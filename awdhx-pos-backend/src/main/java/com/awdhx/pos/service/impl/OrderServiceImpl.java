package com.awdhx.pos.service.impl;

import com.awdhx.pos.domain.OrderStatus;
import com.awdhx.pos.domain.PaymentType;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.OrderMapper;
import com.awdhx.pos.modal.*;
import com.awdhx.pos.payload.dto.OrderDto;
import com.awdhx.pos.repository.OrderRepository;
import com.awdhx.pos.repository.ProductRepository;
import com.awdhx.pos.service.OrderService;
import com.awdhx.pos.service.UserService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class OrderServiceImpl implements OrderService {
    private final OrderRepository orderRepository;
    private final UserService userService;
    private final ProductRepository productRepository;


    public OrderServiceImpl(OrderRepository orderRepository, UserService userService, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userService = userService;
        this.productRepository = productRepository;
    }

    @Override
    public OrderDto createOrder(OrderDto orderDto) throws UserException, Exception {
        User cashier=userService.getCurrentUser();
        Branch branch=cashier.getBranch();
        if(branch == null){
            throw new Exception("Cashier Branch not found");
        }

        Order order=Order.builder()
                .branch(branch)
                .cashier(cashier)
                .customer(orderDto.getCustomer())
                .paymentType(orderDto.getPaymentType())
                .build();

        List<OrderItem> orderItems=orderDto.getItems().stream()
                .map(item->{
                    Product  product= null;
                    try {
                        product = productRepository.findById(item.getProductId())
                               .orElseThrow(()->new Exception("product not foud..."));
                    } catch (Exception e) {
                        throw new RuntimeException(e);
                    }
                    return OrderItem.builder()
                                 .product(product)
                                 .quantity(item.getQuantity())
                                 .price(product.getSellingPrice() * item.getQuantity())
                                 .order(order)
                                 .build();


                }).collect(Collectors.toList());
        double total=orderItems.stream().mapToDouble(OrderItem::getPrice).sum();
        order.setTotalAmount(total);
        Order savedOrder=orderRepository.save(order);
        return OrderMapper.toDTO(savedOrder);
    }

    @Override
    public OrderDto getOrderById(Long id) throws Exception {
        return  orderRepository.findById(id).map(OrderMapper::toDTO).orElseThrow(()->new Exception("order not found with id: "+id));
    }

    @Override
    public List<OrderDto> getOrderByBranch(Long branchId, Long customerId, Long cashierId, PaymentType paymentType, OrderStatus status) {
        return orderRepository.findByBranchId(branchId)
                .stream()
                .filter(order -> customerId == null ||
                        (order.getCustomer() != null &&
                                order.getCustomer().getId().equals(customerId)))
                .filter(order -> cashierId == null ||
                        (order.getCashier() != null &&
                                order.getCashier().getId().equals(cashierId)))
                .filter(order -> paymentType == null ||
                        order.getPaymentType() == paymentType)
                .filter(order -> status == null ||
                        order.getOrderStatus() == status)
                .map(OrderMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<OrderDto> getOrderByCashier(Long cashierId) {
        return orderRepository.findByCashierId(cashierId).stream()
                .map(OrderMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteOrder(Long id) throws Exception {
        Order order=orderRepository.findById(id).orElseThrow(()->new Exception("order not found with id: "+id));
        orderRepository.delete(order);
    }

    @Override
    public List<OrderDto> getTodayOrdersByBranch(Long branchId) {
        LocalDate today=LocalDate.now();
        LocalDateTime start=today.atStartOfDay();
        LocalDateTime end=today.plusDays(1).atStartOfDay();


        return orderRepository.findByBranchIdAndCreatedAtBetween(branchId,start,end).stream()
                .map(OrderMapper::toDTO).collect(Collectors.toList());
    }

    @Override
    public List<OrderDto> getOrdersByCustomerId(Long customerId) {
        return orderRepository.findByCustomerId(customerId).stream()
                .map(OrderMapper::toDTO).collect(Collectors.toList());
    }

    @Override
    public List<OrderDto> getTop5RecentOrdersByBranchid(Long branchid) {
        return orderRepository.findTop5ByBranchIdOrderByCreatedAtDesc(branchid).stream()
                .map(OrderMapper::toDTO).collect(Collectors.toList());
    }
}
