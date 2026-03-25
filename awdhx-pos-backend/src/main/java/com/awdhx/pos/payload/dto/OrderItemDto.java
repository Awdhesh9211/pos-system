package com.awdhx.pos.payload.dto;


public class OrderItemDto {
    private Long id;
    private Integer quantity;
    private Double price;
    private ProductDto product;
    private Long productId;
    private Long orderId;

    public OrderItemDto() {

    }

    // Builder
    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        private final OrderItemDto dto;

        public Builder() {
            dto = new OrderItemDto();
        }

        public Builder id(Long id) {
            dto.setId(id);
            return this;
        }

        public Builder quantity(Integer quantity) {
            dto.setQuantity(quantity);
            return this;
        }

        public Builder price(Double price) {
            dto.setPrice(price);
            return this;
        }

        public Builder product(ProductDto product) {
            dto.setProduct(product);
            return this;
        }

        public Builder orderId(Long orderId) {
            dto.setOrderId(orderId);
            return this;
        }

        public Builder productId(Long productId) {
            dto.setProductId(productId);
            return this;
        }

        public OrderItemDto build() {
            return dto;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public ProductDto getProduct() {
        return product;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public void setProduct(ProductDto product) {
        this.product = product;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }
}
