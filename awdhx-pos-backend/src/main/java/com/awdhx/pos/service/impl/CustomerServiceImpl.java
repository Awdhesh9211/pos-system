package com.awdhx.pos.service.impl;

import com.awdhx.pos.modal.Customer;
import com.awdhx.pos.repository.CustomerRepository;
import com.awdhx.pos.service.CustomerService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerServiceImpl(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }


    @Override
    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    @Override
    public Customer updateCustomer(Long id, Customer customer) throws Exception {
        Customer customerToUpdate=customerRepository.findById(id).orElseThrow(()->new Exception("user not found"));
        Optional.ofNullable(customer.getFullName())
                .ifPresent(customerToUpdate::setFullName);
        Optional.ofNullable(customer.getEmail())
                .ifPresent(customerToUpdate::setEmail);
        Optional.ofNullable(customer.getPhone())
                .ifPresent(customerToUpdate::setPhone);

        return customerRepository.save(customerToUpdate);
    }

    @Override
    public void deleteCustomer(Long id) throws Exception {
        Customer customerToDelete=customerRepository.findById(id).orElseThrow(()->new Exception("user not found"));
        customerRepository.delete(customerToDelete);
    }

    @Override
    public Customer getCustomer(Long id) throws Exception {
        return customerRepository.findById(id).orElseThrow(()->new Exception("user not found"));
    }

    @Override
    public List<Customer> getAllCustomer() {
        return customerRepository.findAll();
    }

    @Override
    public List<Customer> searchCustomers(String keyword) {
        return customerRepository.findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCase(keyword,keyword);
    }
}
