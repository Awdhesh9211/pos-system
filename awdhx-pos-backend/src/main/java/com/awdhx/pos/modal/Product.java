package com.awdhx.pos.modal;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String sku;

    private String description;
    private Double mrp;
    private Double sellingPrice;
    private String brand;
    private String image;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "store_id")
    private Store store;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public Product() {}

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    /* ---------- BUILDER ---------- */

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        private final Product product = new Product();

        public Builder id(Long id) {
            product.id = id;
            return this;
        }

        public Builder name(String name) {
            product.name = name;
            return this;
        }

        public Builder sku(String sku) {
            product.sku = sku;
            return this;
        }

        public Builder description(String description) {
            product.description = description;
            return this;
        }

        public Builder mrp(Double mrp) {
            product.mrp = mrp;
            return this;
        }

        public Builder sellingPrice(Double sellingPrice) {
            product.sellingPrice = sellingPrice;
            return this;
        }

        public Builder brand(String brand) {
            product.brand = brand;
            return this;
        }

        public Builder image(String image) {
            product.image = image;
            return this;
        }

        public Builder category(Category category) {
            product.category = category;
            return this;
        }

        public Builder store(Store store) {
            product.store = store;
            return this;
        }

        public Builder createdAt(LocalDateTime createdAt) {
            product.createdAt = createdAt;
            return this;
        }

        public Builder updatedAt(LocalDateTime updatedAt) {
            product.updatedAt = updatedAt;
            return this;
        }

        public Product build() {
            return product;
        }
    }

    /* ---------- GETTERS / SETTERS ---------- */

    public Long getId() { return id; }

    public String getName() { return name; }

    public String getSku() { return sku; }

    public String getDescription() { return description; }

    public Double getMrp() { return mrp; }

    public Double getSellingPrice() { return sellingPrice; }

    public String getBrand() { return brand; }

    public String getImage() { return image; }

    public Category getCategory() { return category; }

    public Store getStore() { return store; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setId(Long id) { this.id = id; }

    public void setName(String name) { this.name = name; }

    public void setSku(String sku) { this.sku = sku; }

    public void setDescription(String description) { this.description = description; }

    public void setMrp(Double mrp) { this.mrp = mrp; }

    public void setSellingPrice(Double sellingPrice) { this.sellingPrice = sellingPrice; }

    public void setBrand(String brand) { this.brand = brand; }

    public void setImage(String image) { this.image = image; }

    public void setCategory(Category category) { this.category = category; }

    public void setStore(Store store) { this.store = store; }

    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}