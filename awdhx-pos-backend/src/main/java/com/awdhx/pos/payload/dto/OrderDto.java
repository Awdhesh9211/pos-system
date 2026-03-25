package com.awdhx.pos.payload.dto;

import com.awdhx.pos.domain.PaymentType;
import com.awdhx.pos.modal.Customer;
import com.awdhx.pos.modal.Order;

import java.time.LocalDateTime;
import java.util.List;


public class OrderDto {
    private Long id;
    private Double totalAmount;
    private BranchDto branch;
    private UserDto cashier;
    private Long branchId;
    private Long customerId;
    private Customer customer;
    private PaymentType paymentType;
    private List<OrderItemDto> items;
    private LocalDateTime createdAt;

    public OrderDto() {

    }

    // Builder
    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        private final OrderDto orderDto;

        public Builder() {
            orderDto = new OrderDto();
        }

        public Builder id(Long id) {
            orderDto.setId(id);
            return this;
        }

        public Builder totalAmount(Double totalAmount) {
            orderDto.setTotalAmount(totalAmount);
            return this;
        }

        public Builder branch(BranchDto branch) {
            orderDto.setBranch(branch);
            return this;
        }

        public Builder cashier(UserDto cashier) {
            orderDto.setCashier(cashier);
            return this;
        }

        public Builder branchId(Long branchId) {
            orderDto.setBranchId(branchId);
            return this;
        }

        public Builder customerId(Long customerId) {
            orderDto.setCustomerId(customerId);
            return this;
        }

        public Builder customer(Customer customer) {
            orderDto.setCustomer(customer);
            return this;
        }

        public Builder paymentType(PaymentType paymentType) {
            orderDto.setPaymentType(paymentType);
            return this;
        }

        public Builder items(List<OrderItemDto> items) {
            orderDto.setItems(items);
            return this;
        }

        public Builder createdAt(LocalDateTime createdAt) {
            orderDto.setCreatedAt(createdAt);
            return this;
        }

        public OrderDto build() {
            return orderDto;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public BranchDto getBranch() {
        return branch;
    }

    public void setBranch(BranchDto branch) {
        this.branch = branch;
    }

    public UserDto getCashier() {
        return cashier;
    }

    public void setCashier(UserDto cashier) {
        this.cashier = cashier;
    }

    public Long getBranchId() {
        return branchId;
    }

    public void setBranchId(Long branchId) {
        this.branchId = branchId;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<OrderItemDto> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDto> items) {
        this.items = items;
    }

    public PaymentType getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(PaymentType paymentType) {
        this.paymentType = paymentType;
    }
}
