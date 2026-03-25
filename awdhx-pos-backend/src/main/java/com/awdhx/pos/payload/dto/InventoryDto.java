package com.awdhx.pos.payload.dto;

import java.time.LocalDateTime;

public class InventoryDto {

    private Long id;
    private BranchDto branch;
    private ProductDto product;
    private Long productId;
    private Long branchId;
    private Integer quantity;
    private LocalDateTime lastUpdate;

    public InventoryDto() {
    }

    public InventoryDto(Long id, BranchDto branch, ProductDto product, Integer quantity, LocalDateTime lastUpdate,Long branchId,Long productId) {
        this.id = id;
        this.branch = branch;
        this.product = product;
        this.quantity = quantity;
        this.lastUpdate = lastUpdate;
        this.branchId=branchId;
        this.productId=productId;
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public BranchDto getBranch() {
        return branch;
    }

    public void setBranch(BranchDto branch) {
        this.branch = branch;
    }

    public ProductDto getProduct() {
        return product;
    }

    public void setProduct(ProductDto product) {
        this.product = product;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public LocalDateTime getLastUpdate() {
        return lastUpdate;
    }

    public void setLastUpdate(LocalDateTime lastUpdate) {
        this.lastUpdate = lastUpdate;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public Long getBranchId() {
        return branchId;
    }

    public void setBranchId(Long branchId) {
        this.branchId = branchId;
    }
    // Builder

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        private Long id;
        private BranchDto branch;
        private ProductDto product;
        private Long productId;
        private Long branchId;
        private Integer quantity;
        private LocalDateTime lastUpdate;

        public Builder id(Long id) {
            this.id = id;
            return this;
        }

        public Builder branch(BranchDto branch) {
            this.branch = branch;
            return this;
        }

        public Builder product(ProductDto product) {
            this.product = product;
            return this;
        }

        public Builder productId(Long id){
            this.productId=id;
            return  this;
        }
        public Builder branchId(Long id){
            this.branchId=id;
            return this;
        }


        public Builder quantity(Integer quantity) {
            this.quantity = quantity;
            return this;
        }

        public Builder lastUpdate(LocalDateTime lastUpdate) {
            this.lastUpdate = lastUpdate;
            return this;
        }

        public InventoryDto build() {
            return new InventoryDto(id, branch, product, quantity, lastUpdate,branchId,productId);
        }
    }
}