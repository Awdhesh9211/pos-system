package com.awdhx.pos.service.impl;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.RefundMapper;
import com.awdhx.pos.modal.Branch;
import com.awdhx.pos.modal.Order;
import com.awdhx.pos.modal.Refund;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.RefundDto;
import com.awdhx.pos.repository.OrderRepository;
import com.awdhx.pos.repository.RefundRepository;
import com.awdhx.pos.service.RefundService;
import com.awdhx.pos.service.UserService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class RefundServiceImpl implements RefundService {

    private final RefundRepository refundRepository;
    private final UserService userService;
    private final OrderRepository orderRepository;


    public RefundServiceImpl(RefundRepository refundRepository, UserService userService, OrderRepository orderRepository) {
        this.refundRepository = refundRepository;
        this.userService = userService;
        this.orderRepository = orderRepository;
    }


    @Override
    public RefundDto createRefund(RefundDto refundDto) throws UserException, Exception {
        User cashier=userService.getCurrentUser();
        Order order=orderRepository.findById(refundDto.getOrderId()).orElseThrow(
                ()->new Exception("Order not Found")
        );
        Branch branch=order.getBranch();
        Refund createRefund= Refund.builder()
                .branch(branch)
                .cashier(cashier)
                .order(order)
                .reason(refundDto.getReason())
                .paymentType(refundDto.getPaymentType())
                .amount(refundDto.getAmount())
                .createdAt(refundDto.getCreatedAt())
                .build();
        createRefund=refundRepository.save(createRefund);
        return RefundMapper.toDto(createRefund);
    }

    @Override
    public List<RefundDto> getAllrefunds() {
        return refundRepository.findAll().stream()
                .map(RefundMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<RefundDto> getRefundByCashier(Long cashierId) {
        return refundRepository.findByCashierId(cashierId).stream()
                .map(RefundMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<RefundDto> getRefundByBranch(Long branchId) {
        return refundRepository.findByBranchId(branchId).stream()
                .map(RefundMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<RefundDto> getRefundByShiftReport(Long shiftReportId) {
        return refundRepository.findByShiftReportId(shiftReportId).stream()
                .map(RefundMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<RefundDto> getRefundByCashierAndDateRange(
            Long cashierId,
            LocalDateTime startDate,
            LocalDateTime endDate) throws UserException {
        User cashier=userService.getCurrentUser();
        return refundRepository.findByCashierIdAndCreatedAtBetween(cashierId,startDate,endDate).stream()
                .map(RefundMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public RefundDto getRefundById(Long refundId) throws Exception {
        return refundRepository.findById(refundId).map(RefundMapper::toDto).orElseThrow(
                ()->new Exception("refund not found")
        );
    }

    @Override
    public void deleteRefund(Long refundId) throws Exception {
       Refund refund=refundRepository.findById(refundId).orElseThrow(
               ()->new Exception("refund not found")
       );
       refundRepository.delete(refund);
    }
}
