package com.awdhx.pos.modal;

import jakarta.persistence.*;

@Entity
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String name;
    @ManyToOne
    private Store store;

    public Category() {
    }


    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {

        Category category=new Category();

        public Builder id(Long id) {
            category.id = id;
            return this;
        }

        public Builder name(String name) {
            category.name = name;
            return this;
        }

        public Builder store(Store store) {
            category.store = store;
            return this;
        }

        public Category build() {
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

    public Store getStore() {
        return store;
    }

    public void setStore(Store store) {
        this.store = store;
    }
}
