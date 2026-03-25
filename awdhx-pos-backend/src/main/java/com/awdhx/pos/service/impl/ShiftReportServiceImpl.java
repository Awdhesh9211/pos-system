package com.awdhx.pos.service.impl;

import com.awdhx.pos.domain.PaymentType;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.ShiftReportMapper;
import com.awdhx.pos.modal.*;
import com.awdhx.pos.payload.dto.ShiftReportDto;
import com.awdhx.pos.repository.*;
import com.awdhx.pos.service.ShiftReportService;
import com.awdhx.pos.service.UserService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ShiftReportServiceImpl implements ShiftReportService {

    private final ShiftReportrepository shiftReportrepository;
    private final UserService userService;
    private final BranchRepository branchRepository;
    private final RefundRepository refundRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    public ShiftReportServiceImpl(ShiftReportrepository shiftReportrepository, UserService userService, BranchRepository branchRepository, RefundRepository refundRepository, OrderRepository orderRepository, UserRepository userRepository) {
        this.shiftReportrepository = shiftReportrepository;
        this.userService = userService;
        this.branchRepository = branchRepository;
        this.refundRepository = refundRepository;
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
    }


    @Override
    public ShiftReportDto startShift(Long cashierId, Long branchId, LocalDateTime shiftStart) throws UserException, Exception {
        User currentUser=userService.getCurrentUser();
        shiftStart=LocalDateTime.now();
        LocalDateTime startOfDay=shiftStart.withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay=shiftStart.withHour(23).withMinute(59).withSecond(59);
        Optional<ShiftReport> existing=shiftReportrepository.findByCashierAndShiftStartBetween(currentUser,startOfDay,endOfDay);
        if(existing.isPresent()){
            throw new Exception("Shift Already started today");
        }
        Branch branch=currentUser.getBranch();
        ShiftReport shiftReport=ShiftReport.builder()
                .cashier(currentUser)
                .shiftStart(shiftStart)
                .branch(branch)
                .build();
        shiftReport=shiftReportrepository.save(shiftReport);
        return ShiftReportMapper.toDto(shiftReport);
    }

    @Override
    public ShiftReportDto endShift(Long shiftReportId, LocalDateTime shiftEnd) throws UserException, Exception {
        User currentUser=userService.getCurrentUser();
        ShiftReport shiftReport=shiftReportrepository
                .findTopByCashierAndShiftEndIsNullOrderByShiftStartDesc(currentUser)
                .orElseThrow(()->new Exception("Shift not found"));
        shiftReport.setShiftEnd(shiftEnd);

        List<Refund> refunds=refundRepository.findByCashierIdAndCreatedAtBetween(
                currentUser.getId(),
                shiftReport.getShiftStart(),
                shiftReport.getShiftEnd()
        );

        double totalRefunds=refunds.stream()
                .mapToDouble(refund -> refund.getAmount()!=null ? refund.getAmount():0.0).sum();
        List<Order> orders=orderRepository.findByCashierAndCreatedAtBetween(
                currentUser,
                shiftReport.getShiftStart(),
                shiftReport.getShiftEnd()
        );

        double totalSales=orders.stream()
                .mapToDouble(order -> order.getTotalAmount()!=null ? order.getTotalAmount():0.0).sum();

        int totalOrders=orders.size();

        double netSales=totalSales-totalRefunds;
        shiftReport.setTotalRefunds(totalRefunds);
        shiftReport.setTotalRefunds(totalRefunds);
        shiftReport.setTotalOrders(totalOrders);
        shiftReport.setPaymentSummaries(getPaymentSummeries(orders,totalSales));
        shiftReport.setTopSellingProducts(getTopSellingProducts(orders));
        shiftReport.setRecentOrders(getRecentOrders(orders));
        shiftReport.setNetSale(netSales);
        ShiftReport saved=shiftReportrepository.save(shiftReport);
        return ShiftReportMapper.toDto(saved);
    }



    @Override
    public ShiftReportDto getShiftReportById(Long id) throws Exception {
        return shiftReportrepository.findById(id).map(ShiftReportMapper::toDto).orElseThrow(()->new Exception("Shidt not found"));
    }

    @Override
    public List<ShiftReportDto> getAllShiftReports() {
        return shiftReportrepository.findAll().stream().map(ShiftReportMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ShiftReportDto> getShiftReportsByBranchId(Long branchId) {
        return shiftReportrepository.findByBranchId(branchId).stream()
                .map(ShiftReportMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ShiftReportDto> getShiftReportsByCashierId(Long cashierId) {
        return shiftReportrepository.findByCashierId(cashierId).stream()
                .map(ShiftReportMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public ShiftReportDto getCurrentShiftProgress(Long cashierId) throws UserException, Exception {
        User user=userService.getCurrentUser();
        ShiftReport shiftReport=shiftReportrepository.findTopByCashierAndShiftEndIsNullOrderByShiftStartDesc(user)
                .orElseThrow(()->new Exception("no active shift found"));
        LocalDateTime now=LocalDateTime.now();
        List<Order> orders=orderRepository.findByCashierAndCreatedAtBetween(
                user,
                shiftReport.getShiftStart(),
                now
        );


        List<Refund> refunds=refundRepository.findByCashierIdAndCreatedAtBetween(
                user.getId(),
                shiftReport.getShiftStart(),
                shiftReport.getShiftEnd()
        );

        double totalRefunds=refunds.stream()
                .mapToDouble(refund -> refund.getAmount()!=null ? refund.getAmount():0.0).sum();

        double totalSales=orders.stream()
                .mapToDouble(order -> order.getTotalAmount()!=null ? order.getTotalAmount():0.0).sum();

        int totalOrders=orders.size();

        double netSales=totalSales-totalRefunds;

        shiftReport.setTotalRefunds(totalRefunds);
        shiftReport.setTotalRefunds(totalRefunds);
        shiftReport.setTotalOrders(totalOrders);
        shiftReport.setPaymentSummaries(getPaymentSummeries(orders,totalSales));
        shiftReport.setTopSellingProducts(getTopSellingProducts(orders));
        shiftReport.setRecentOrders(getRecentOrders(orders));
        shiftReport.setNetSale(netSales);
        ShiftReport saved=shiftReportrepository.save(shiftReport);
        return ShiftReportMapper.toDto(saved);
    }

    @Override
    public ShiftReportDto getShiftByCashierAndDate(Long cashierId, LocalDateTime date) throws UserException, Exception {
        User cashier=userRepository.findById(cashierId).orElseThrow(()->new UserException("Cashier Not Found"));
        LocalDateTime startOfDay=date.withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay=date.withHour(23).withMinute(59).withSecond(59);
        ShiftReport report=shiftReportrepository.findByCashierAndShiftStartBetween(cashier,startOfDay,endOfDay)
                .orElseThrow(()->new Exception("shiftreport not found"));


        return ShiftReportMapper.toDto(report);
    }



    //HELPER FUNCTION

    private List<Order> getRecentOrders(List<Order> orders) {
        return orders.stream()
                .sorted(Comparator.comparing(Order::getCreatedAt).reversed())
                .limit(5)
                .collect(Collectors.toList());
    }

    private List<Product> getTopSellingProducts(List<Order> orders) {
        Map<Product,Integer> productIntegerMap=new HashMap<>();
        for(Order order:orders){
            for(OrderItem item:order.getItem()){
                Product product=item.getProduct();
                productIntegerMap.put(product,productIntegerMap.getOrDefault(product,0)+ item.getQuantity());

            }
        }
        return productIntegerMap.entrySet().stream()
                .sorted((a,b)->b.getValue().compareTo(a.getValue()))
                .limit(5)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    private List<PaymentSummary> getPaymentSummeries(List<Order> orders, double totalSales) {

        // cash-orders,card-orders

       Map<PaymentType,List<Order>>  paymentTypeListMap=orders.stream()
               .collect(Collectors.groupingBy(order->order.getPaymentType()!=null?order.getPaymentType():PaymentType.CASH));
       List<PaymentSummary> paymentSummaries=new ArrayList<>();
       for(Map.Entry<PaymentType,List<Order>> entry:paymentTypeListMap.entrySet()){
           double amount=entry.getValue().stream()
                   .mapToDouble(o->o.getTotalAmount()!=null?o.getTotalAmount():0.0).sum();
           int transaction=entry.getValue().size();
           double percentage=(amount/totalSales)*100;
           PaymentSummary paymentSummary=new PaymentSummary();
           paymentSummary.setPaymentType(entry.getKey());
           paymentSummary.setTotalAmount(amount);
           paymentSummary.setTransactionCount(transaction);
           paymentSummary.setPercentage(percentage);
           paymentSummaries.add(paymentSummary);
       }

       return paymentSummaries;

    }
}
