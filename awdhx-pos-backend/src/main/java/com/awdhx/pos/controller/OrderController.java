package com.awdhx.pos.controller;

import com.awdhx.pos.domain.OrderStatus;
import com.awdhx.pos.domain.PaymentType;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.OrderDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.OrderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Create Order
    @PostMapping
    public ResponseEntity<OrderDto> createOrder(@RequestBody OrderDto orderDto) throws Exception, UserException {

        OrderDto createdOrder = orderService.createOrder(orderDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdOrder);
    }

    // Get Order By Id
    @GetMapping("/{id}")
    public ResponseEntity<OrderDto> getOrderById(@PathVariable Long id) throws Exception {

        OrderDto order = orderService.getOrderById(id);
        return ResponseEntity.ok(order);
    }

    // Get Orders By Branch with Filters
    @GetMapping("/branch/{branchId}")
    public ResponseEntity<List<OrderDto>> getOrdersByBranch(
            @PathVariable Long branchId,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long cashierId,
            @RequestParam(required = false) PaymentType paymentType,
            @RequestParam(required = false) OrderStatus status
    ) {

        List<OrderDto> orders = orderService.getOrderByBranch(
                branchId, customerId, cashierId, paymentType, status
        );

        return ResponseEntity.ok(orders);
    }

    // Get Orders By Cashier
    @GetMapping("/cashier/{cashierId}")
    public ResponseEntity<List<OrderDto>> getOrdersByCashier(@PathVariable Long cashierId) {

        List<OrderDto> orders = orderService.getOrderByCashier(cashierId);
        return ResponseEntity.ok(orders);
    }

    // Delete Order
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteOrder(@PathVariable Long id) throws Exception {

        orderService.deleteOrder(id);
        ApiResponse response=new ApiResponse();
        response.setMessage("Order deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Today Orders By Branch
    @GetMapping("/branch/{branchId}/today")
    public ResponseEntity<List<OrderDto>> getTodayOrdersByBranch(@PathVariable Long branchId) {

        List<OrderDto> orders = orderService.getTodayOrdersByBranch(branchId);
        return ResponseEntity.ok(orders);
    }

    // Orders By Customer
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<OrderDto>> getOrdersByCustomer(@PathVariable Long customerId) {

        List<OrderDto> orders = orderService.getOrdersByCustomerId(customerId);
        return ResponseEntity.ok(orders);
    }

    // Top 5 Recent Orders
    @GetMapping("/branch/{branchId}/recent")
    public ResponseEntity<List<OrderDto>> getTopRecentOrders(@PathVariable Long branchId) {

        List<OrderDto> orders = orderService.getTop5RecentOrdersByBranchid(branchId);
        return ResponseEntity.ok(orders);
    }
}