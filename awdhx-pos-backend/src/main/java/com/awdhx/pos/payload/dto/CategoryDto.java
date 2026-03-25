package com.awdhx.pos.payload.dto;


public class CategoryDto {
    private Long id;
    private String name;
    private Long storeId;



    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        CategoryDto category=new CategoryDto();

        public Builder id(Long id) {
            category.id = id;
            return this;
        }

        public Builder name(String name) {
            category.name = name;
            return this;
        }

        public Builder storeId(Long storeId) {
            category.storeId = storeId;
            return this;
        }

        public CategoryDto build() {
            return category;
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

    public Long getStoreId() {
        return storeId;
    }

    public void setStoreId(Long store) {
        this.storeId = store;
    }
}
