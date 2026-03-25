package com.awdhx.pos.payload.dto;

import com.awdhx.pos.domain.StoreStatus;
import com.awdhx.pos.modal.StoreContact;
import java.time.LocalDateTime;

public class StoreDto {
    private Long id;
    private String brand;
    private UserDto storeAdmin;
    private String description;
    private String storeType;
    private StoreStatus status;
    private StoreContact contact;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public StoreDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }



    public UserDto getStoreAdmin() {
        return storeAdmin;
    }

    public void setStoreAdmin(UserDto storeAdmin) {
        this.storeAdmin = storeAdmin;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStoreType() {
        return storeType;
    }

    public void setStoreType(String storeType) {
        this.storeType = storeType;
    }

    public StoreStatus getStatus() {
        return status;
    }

    public void setStatus(StoreStatus status) {
        this.status = status;
    }

    public StoreContact getContact() {
        return contact;
    }

    public void setContact(StoreContact contact) {
        this.contact = contact;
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
