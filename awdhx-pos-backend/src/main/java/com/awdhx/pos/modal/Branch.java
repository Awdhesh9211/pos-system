package com.awdhx.pos.modal;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Entity
public class Branch {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String name;
    private String address;
    private String phone;
    private String email;

    @ElementCollection
    private List<String> workingDays;

    private LocalTime openTime;
    private LocalTime closeTime;


    @ManyToOne
    private Store store;

    @OneToOne(cascade = CascadeType.REMOVE)
    private User manager;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Branch() {
    }
    /* ---------- BUILDER ---------- */

    public static Builder builder(){
        return new Builder();
    }

    public static class Builder{

        private final Branch branch = new Branch();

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

        public Builder store(Store store){
            branch.store = store;
            return this;
        }

        public Builder manager(User manager){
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

        public Branch build(){
            return branch;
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

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public List<String> getWorkingDays() {
        return workingDays;
    }

    public void setWorkingDays(List<String> workingDays) {
        this.workingDays = workingDays;
    }

    public LocalTime getOpenTime() {
        return openTime;
    }

    public void setOpenTime(LocalTime openTime) {
        this.openTime = openTime;
    }

    public LocalTime getCloseTime() {
        return closeTime;
    }

    public void setCloseTime(LocalTime closeTime) {
        this.closeTime = closeTime;
    }

    public Store getStore() {
        return store;
    }

    public void setStore(Store store) {
        this.store = store;
    }

    public User getManager() {
        return manager;
    }

    public void setManager(User manager) {
        this.manager = manager;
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
