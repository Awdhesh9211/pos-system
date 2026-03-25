package com.awdhx.pos.payload.dto;

import com.awdhx.pos.modal.PaymentSummary;

import java.time.LocalDateTime;
import java.util.List;

public class ShiftReportDto {

    private Long id;
    private LocalDateTime shiftStart;
    private LocalDateTime shiftEnd;

    private Double totalSales;
    private Double totalRefunds;
    private Double netSale;
    private Integer totalOrders;

    private UserDto cashier;
    private BranchDto branch;
    private Long cashierId;
    private Long branchId;
    private List<PaymentSummary> paymentSummaries;
    private List<ProductDto> topSellingProducts;
    private List<OrderDto> recentOrders;
    private List<RefundDto> refunds;

    public ShiftReportDto() {
    }

    private ShiftReportDto(Builder builder) {
        this.id = builder.id;
        this.shiftStart = builder.shiftStart;
        this.shiftEnd = builder.shiftEnd;
        this.totalSales = builder.totalSales;
        this.totalRefunds = builder.totalRefunds;
        this.netSale = builder.netSale;
        this.totalOrders = builder.totalOrders;
        this.cashier = builder.cashier;
        this.branch = builder.branch;
        this.paymentSummaries = builder.paymentSummaries;
        this.topSellingProducts = builder.topSellingProducts;
        this.recentOrders = builder.recentOrders;
        this.refunds = builder.refunds;
        this.cashierId=builder.cashierId;
        this.branchId=builder.branchId;
    }

    /* ---------- Getters & Setters ---------- */

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDateTime getShiftStart() {
        return shiftStart;
    }

    public void setShiftStart(LocalDateTime shiftStart) {
        this.shiftStart = shiftStart;
    }

    public LocalDateTime getShiftEnd() {
        return shiftEnd;
    }

    public void setShiftEnd(LocalDateTime shiftEnd) {
        this.shiftEnd = shiftEnd;
    }

    public Double getTotalSales() {
        return totalSales;
    }

    public void setTotalSales(Double totalSales) {
        this.totalSales = totalSales;
    }

    public Double getTotalRefunds() {
        return totalRefunds;
    }

    public void setTotalRefunds(Double totalRefunds) {
        this.totalRefunds = totalRefunds;
    }

    public Double getNetSale() {
        return netSale;
    }

    public void setNetSale(Double netSale) {
        this.netSale = netSale;
    }

    public Integer getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(Integer totalOrders) {
        this.totalOrders = totalOrders;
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

    public List<PaymentSummary> getPaymentSummaries() {
        return paymentSummaries;
    }

    public void setPaymentSummaries(List<PaymentSummary> paymentSummaries) {
        this.paymentSummaries = paymentSummaries;
    }

    public List<ProductDto> getTopSellingProducts() {
        return topSellingProducts;
    }

    public void setTopSellingProducts(List<ProductDto> products) {
        this.topSellingProducts = topSellingProducts;
    }

    public List<OrderDto> getRecentOrders() {
        return recentOrders;
    }

    public void setRecentOrders(List<OrderDto> recentOrders) {
        this.recentOrders = recentOrders;
    }

    public List<RefundDto> getRefunds() {
        return refunds;
    }

    public void setRefunds(List<RefundDto> refunds) {
        this.refunds = refunds;
    }

    public Long getCashierId() {
        return cashierId;
    }

    public void setCashierId(Long cashierId) {
        this.cashierId = cashierId;
    }

    public Long getBranchId() {
        return branchId;
    }

    public void setBranchId(Long branchId) {
        this.branchId = branchId;
    }

    /* ---------- Builder ---------- */

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        private Long id;
        private LocalDateTime shiftStart;
        private LocalDateTime shiftEnd;
        private Double totalSales;
        private Double totalRefunds;
        private Double netSale;
        private Integer totalOrders;
        private UserDto cashier;
        private BranchDto branch;
        private Long cashierId;
        private Long branchId;
        private List<PaymentSummary> paymentSummaries;
        private List<ProductDto> topSellingProducts;
        private List<OrderDto> recentOrders;
        private List<RefundDto> refunds;

        public Builder id(Long id) {
            this.id = id;
            return this;
        }
        public Builder branchId(Long branchId) {
            this.branchId = branchId;
            return this;
        }
        public Builder cashierId(Long cashierId) {
            this.cashierId=cashierId;
            return this;
        }

        public Builder shiftStart(LocalDateTime shiftStart) {
            this.shiftStart = shiftStart;
            return this;
        }

        public Builder shiftEnd(LocalDateTime shiftEnd) {
            this.shiftEnd = shiftEnd;
            return this;
        }

        public Builder totalSales(Double totalSales) {
            this.totalSales = totalSales;
            return this;
        }

        public Builder totalRefunds(Double totalRefunds) {
            this.totalRefunds = totalRefunds;
            return this;
        }

        public Builder netSale(Double netSale) {
            this.netSale = netSale;
            return this;
        }

        public Builder totalOrders(Integer totalOrders) {
            this.totalOrders = totalOrders;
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

        public Builder paymentSummaries(List<PaymentSummary> paymentSummaries) {
            this.paymentSummaries = paymentSummaries;
            return this;
        }

        public Builder topSellingProducts(List<ProductDto> topSellingProducts) {
            this.topSellingProducts = topSellingProducts;
            return this;
        }

        public Builder recentOrders(List<OrderDto> recentOrders) {
            this.recentOrders = recentOrders;
            return this;
        }

        public Builder refunds(List<RefundDto> refunds) {
            this.refunds = refunds;
            return this;
        }

        public ShiftReportDto build() {
            return new ShiftReportDto(this);
        }
    }
}