package com.awdhx.pos.service;

import com.awdhx.pos.domain.OrderStatus;
import com.awdhx.pos.domain.PaymentType;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.OrderDto;

import java.util.List;

public interface OrderService {
    OrderDto createOrder(OrderDto orderDto) throws UserException, Exception;
    OrderDto getOrderById(Long id) throws Exception;


    List<OrderDto> getOrderByBranch(
            Long branchId,
            Long customerId,
            Long cashierId,
            PaymentType paymentType,
            OrderStatus status
            );

    List<OrderDto> getOrderByCashier(Long cashierId);
    void deleteOrder(Long id) throws Exception;
    List<OrderDto> getTodayOrdersByBranch(Long branchId);
    List<OrderDto> getOrdersByCustomerId(Long customerId);
    List<OrderDto> getTop5RecentOrdersByBranchid(Long branchid);
}
