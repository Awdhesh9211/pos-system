package com.awdhx.pos.modal;

import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.Email;

@Embeddable
public class StoreContact {
    private String address;
    private String phone;
    @Email(message = "invalid email format")
    private String email;

    public StoreContact() {

    }

    public StoreContact(String address, String phone, String email) {
        this.address = address;
        this.phone = phone;
        this.email = email;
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

    public @Email(message = "invalid email format") String getEmail() {
        return email;
    }

    public void setEmail(@Email(message = "invalid email format") String email) {
        this.email = email;
    }
}
