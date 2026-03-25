package com.awdhx.pos.payload.dto;


import com.awdhx.pos.modal.Category;

import java.time.LocalDateTime;

public class ProductDto {
    private Long id;
    private String name;
    private String sku;
    private  String description;
    private Double mrp;
    private Double sellingPrice;
    private String brand;
    private String image;

    private  CategoryDto category;
    private Long storeId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ProductDto() {

    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private final ProductDto dto = new ProductDto();

        public Builder id(Long id){
            dto.id = id;
            return this;
        }

        public Builder name(String name){
            dto.name = name;
            return this;
        }

        public Builder sku(String sku){
            dto.sku = sku;
            return this;
        }

        public Builder description(String description){
            dto.description = description;
            return this;
        }

        public Builder mrp(Double mrp){
            dto.mrp = mrp;
            return this;
        }

        public Builder sellingPrice(Double sellingPrice){
            dto.sellingPrice = sellingPrice;
            return this;
        }

        public Builder brand(String brand){
            dto.brand = brand;
            return this;
        }

        public Builder image(String image){
            dto.image = image;
            return this;
        }

        public Builder category(CategoryDto category){
            dto.category = category;
            return this;
        }

        public Builder storeId(Long storeId){
            dto.storeId = storeId;
            return this;
        }

        public Builder createdAt(LocalDateTime createdAt){
            dto.createdAt = createdAt;
            return this;
        }

        public Builder updatedAt(LocalDateTime updatedAt){
            dto.updatedAt = updatedAt;
            return this;
        }

        public ProductDto build(){
            return dto;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSku() {
        return sku;
    }

    public void setSku(String sku) {
        this.sku = sku;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getMrp() {
        return mrp;
    }

    public void setMrp(Double mrp) {
        this.mrp = mrp;
    }

    public Double getSellingPrice() {
        return sellingPrice;
    }

    public void setSellingPrice(Double sellingPrice) {
        this.sellingPrice = sellingPrice;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public CategoryDto getCategory() {
        return category;
    }

    public void setCategory(CategoryDto category) {
        this.category = category;
    }

    public Long getStoreId() {
        return storeId;
    }

    public void setStoreId(Long storeId) {
        this.storeId = storeId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
