package com.awdhx.pos.payload.dto;


import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

public class BranchDto {

    private Long id;
    private String name;
    private String address;
    private String phone;
    private String email;
    private List<String> workingDays;
    private LocalTime openTime;
    private LocalTime closeTime;

    private Long storeId;   // added
    private StoreDto store;
    private UserDto manager;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public BranchDto(){}

    /* ---------- BUILDER ---------- */

    public static Builder builder(){
        return new Builder();
    }

    public static class Builder{

        private final BranchDto branch = new BranchDto();

        public Builder id(Long id){
            branch.id = id;
            return this;
        }

        public Builder name(String name){
            branch.name = name;
            return this;
        }

        public Builder address(String address){
            branch.address = address;
            return this;
        }

        public Builder phone(String phone){
            branch.phone = phone;
            return this;
        }

        public Builder email(String email){
            branch.email = email;
            return this;
        }

        public Builder workingDays(List<String> workingDays){
            branch.workingDays = workingDays;
            return this;
        }

        public Builder openTime(LocalTime openTime){
            branch.openTime = openTime;
            return this;
        }

        public Builder closeTime(LocalTime closeTime){
            branch.closeTime = closeTime;
            return this;
        }

        public Builder storeId(Long storeId){
            branch.storeId = storeId;
            return this;
        }

        public Builder store(StoreDto store){
            branch.store = store;
            return this;
        }

        public Builder manager(UserDto manager){
            branch.manager = manager;
            return this;
        }

        public Builder createdAt(LocalDateTime createdAt){
            branch.createdAt = createdAt;
            return this;
        }

        public Builder updatedAt(LocalDateTime updatedAt){
            branch.updatedAt = updatedAt;
            return this;
        }

        public BranchDto build(){
            return branch;
        }
    }

    /* ---------- GETTERS ---------- */

    public Long getId() { return id; }

    public String getName() { return name; }

    public String getAddress() { return address; }

    public String getPhone() { return phone; }

    public String getEmail() { return email; }

    public List<String> getWorkingDays() { return workingDays; }

    public LocalTime getOpenTime() { return openTime; }

    public LocalTime getCloseTime() { return closeTime; }

    public Long getStoreId() { return storeId; }

    public StoreDto getStore() { return store; }

    public UserDto getManager() { return manager; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

    /* ---------- SETTERS ---------- */

    public void setId(Long id) { this.id = id; }

    public void setName(String name) { this.name = name; }

    public void setAddress(String address) { this.address = address; }

    public void setPhone(String phone) { this.phone = phone; }

    public void setEmail(String email) { this.email = email; }

    public void setWorkingDays(List<String> workingDays) { this.workingDays = workingDays; }

    public void setOpenTime(LocalTime openTime) { this.openTime = openTime; }

    public void setCloseTime(LocalTime closeTime) { this.closeTime = closeTime; }

    public void setStoreId(Long storeId) { this.storeId = storeId; }

    public void setStore(StoreDto store) { this.store = store; }

    public void setManager(UserDto manager) { this.manager = manager; }

    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
