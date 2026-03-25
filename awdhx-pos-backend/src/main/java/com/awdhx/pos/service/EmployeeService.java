package com.awdhx.pos.service;

import com.awdhx.pos.domain.UserRole;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;

import java.util.List;

public interface EmployeeService {

    //STORE EMPLOYEE
    UserDto createStoreEmployee(UserDto employee,Long storeId) throws  Exception;
    //BRANCH EMPLOYEE
    UserDto createBranchEmployee(UserDto employee,Long branchId) throws  Exception;

    User updateEmployee(Long employeeId, UserDto employee) throws Exception;

    void deleteEmployee(Long employeeId) throws Exception;
    List<User> findStoreEmployee(Long storeId,UserRole role) throws Exception;
    List<User> findBranchEmployee(Long branchId,UserRole role) throws Exception;
}
