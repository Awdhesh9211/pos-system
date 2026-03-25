package com.awdhx.pos.payload.dto;

import com.awdhx.pos.domain.PaymentType;
import java.time.LocalDateTime;

public class RefundDto {

    private Long id;
    private OrderDto order;
    private Long orderId;
    private String reason;
    private Double amount;
    private Long shiftReportId;
    private UserDto cashier;
    private BranchDto branch;
    private PaymentType paymentType;
    private LocalDateTime createdAt;

    // Default Constructor
    public RefundDto() {}

    // Private constructor used by builder
    private RefundDto(Builder builder) {
        this.id = builder.id;
        this.order = builder.order;
        this.orderId = builder.orderId;
        this.reason = builder.reason;
        this.amount = builder.amount;
        this.shiftReportId = builder.shiftReportId;
        this.cashier = builder.cashier;
        this.branch = builder.branch;
        this.paymentType = builder.paymentType;
        this.createdAt = builder.createdAt;
    }

    // Static builder() method
    public static Builder builder() {
        return new Builder();
    }

    // Builder Class
    public static class Builder {

        private Long id;
        private OrderDto order;
        private Long orderId;
        private String reason;
        private Double amount;
        private Long shiftReportId;
        private UserDto cashier;
        private BranchDto branch;
        private PaymentType paymentType;
        private LocalDateTime createdAt;

        public Builder id(Long id) {
            this.id = id;
            return this;
        }

        public Builder order(OrderDto order) {
            this.order = order;
            return this;
        }

        public Builder orderId(Long orderId) {
            this.orderId = orderId;
            return this;
        }

        public Builder reason(String reason) {
            this.reason = reason;
            return this;
        }

        public Builder amount(Double amount) {
            this.amount = amount;
            return this;
        }

        public Builder shiftReportId(Long shiftReportId) {
            this.shiftReportId = shiftReportId;
            return this;
        }

        public Builder cashier(UserDto cashier) {
            this.cashier = cashier;
            return this;
        }

        public Builder branch(BranchDto branch) {
            this.branch = branch;
            return this;
        }

        public Builder paymentType(PaymentType paymentType) {
            this.paymentType = paymentType;
            return this;
        }

        public Builder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public RefundDto build() {
            return new RefundDto(this);
        }
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public OrderDto getOrder() {
        return order;
    }

    public void setOrder(OrderDto order) {
        this.order = order;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public Long getShiftReportId() {
        return shiftReportId;
    }

    public void setShiftReportId(Long shiftReportId) {
        this.shiftReportId = shiftReportId;
    }

    public UserDto getCashier() {
        return cashier;
    }

    public void setCashier(UserDto cashier) {
        this.cashier = cashier;
    }

    public BranchDto getBranch() {
        return branch;
    }

    public void setBranch(BranchDto branch) {
        this.branch = branch;
    }

    public PaymentType getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(PaymentType paymentType) {
        this.paymentType = paymentType;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}