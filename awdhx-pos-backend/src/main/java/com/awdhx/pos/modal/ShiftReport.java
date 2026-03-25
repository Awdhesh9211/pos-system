package com.awdhx.pos.modal;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
public class ShiftReport {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private LocalDateTime shiftStart;
    private LocalDateTime shiftEnd;

    private Double totalSales;
    private Double totalRefunds;
    private Double netSale;
    private Integer totalOrders;

    @ManyToOne
    private User cashier;

    @ManyToOne
    private Branch branch;

    @Transient
    private List<PaymentSummary> paymentSummaries;

    @OneToMany(cascade = CascadeType.ALL)
    private List<Product> topSellingProducts;

    @OneToMany(cascade = CascadeType.ALL)
    private List<Order> recentOrders;

    @OneToMany(mappedBy = "shiftReport", cascade = CascadeType.ALL)
    private List<Refund> refunds;


    public ShiftReport() {
    }

    private ShiftReport(Builder builder) {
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
    }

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
        private User cashier;
        private Branch branch;
        private List<PaymentSummary> paymentSummaries;
        private List<Product> topSellingProducts;
        private List<Order> recentOrders;
        private List<Refund> refunds;

        public Builder id(Long id) {
            this.id = id;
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

        public Builder cashier(User cashier) {
            this.cashier = cashier;
            return this;
        }

        public Builder branch(Branch branch) {
            this.branch = branch;
            return this;
        }

        public Builder paymentSummaries(List<PaymentSummary> paymentSummaries) {
            this.paymentSummaries = paymentSummaries;
            return this;
        }

        public Builder topSellingProducts(List<Product> topSellingProducts) {
            this.topSellingProducts = topSellingProducts;
            return this;
        }

        public Builder recentOrders(List<Order> recentOrders) {
            this.recentOrders = recentOrders;
            return this;
        }

        public Builder refunds(List<Refund> refunds) {
            this.refunds = refunds;
            return this;
        }

        public ShiftReport build() {
            return new ShiftReport(this);
        }
    }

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

    public User getCashier() {
        return cashier;
    }

    public void setCashier(User cashier) {
        this.cashier = cashier;
    }

    public Branch getBranch() {
        return branch;
    }

    public void setBranch(Branch branch) {
        this.branch = branch;
    }

    public List<PaymentSummary> getPaymentSummaries() {
        return paymentSummaries;
    }

    public void setPaymentSummaries(List<PaymentSummary> paymentSummaries) {
        this.paymentSummaries = paymentSummaries;
    }

    public List<Product> getTopSellingProducts() {
        return topSellingProducts;
    }

    public void setTopSellingProducts(List<Product> topSellingProducts) {
        this.topSellingProducts = topSellingProducts;
    }

    public List<Order> getRecentOrders() {
        return recentOrders;
    }

    public void setRecentOrders(List<Order> recentOrders) {
        this.recentOrders = recentOrders;
    }

    public List<Refund> getRefunds() {
        return refunds;
    }

    public void setRefunds(List<Refund> refunds) {
        this.refunds = refunds;
    }
}
