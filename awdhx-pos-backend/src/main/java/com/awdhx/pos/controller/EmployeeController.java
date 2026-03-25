package com.awdhx.pos.controller;

import com.awdhx.pos.domain.UserRole;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.EmployeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Create Store Employee
    @PostMapping("/store/{storeId}")
    public ResponseEntity<UserDto> createStoreEmployee(
            @RequestBody UserDto employee,
            @PathVariable Long storeId
    ) throws Exception {

        UserDto createdEmployee = employeeService.createStoreEmployee(employee, storeId);
        return ResponseEntity.ok(createdEmployee);
    }

    // Create Branch Employee
    @PostMapping("/branch/{branchId}")
    public ResponseEntity<UserDto> createBranchEmployee(
            @RequestBody UserDto employee,
            @PathVariable Long branchId
    ) throws Exception {

        UserDto createdEmployee = employeeService.createBranchEmployee(employee, branchId);
        return ResponseEntity.ok(createdEmployee);
    }

    // Update Employee
    @PutMapping("/{employeeId}")
    public ResponseEntity<User> updateEmployee(
            @PathVariable Long employeeId,
            @RequestBody UserDto employee
    ) throws Exception {

        User updatedEmployee = employeeService.updateEmployee(employeeId, employee);
        return ResponseEntity.ok(updatedEmployee);
    }

    // Delete Employee
    @DeleteMapping("/{employeeId}")
    public ResponseEntity<ApiResponse> deleteEmployee(@PathVariable Long employeeId) throws Exception {

        employeeService.deleteEmployee(employeeId);
        ApiResponse response=new ApiResponse();
        response.setMessage("Employee deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Find Store Employees
    @GetMapping("/store/{storeId}")
    public ResponseEntity<List<User>> findStoreEmployee(
            @PathVariable Long storeId,
            @RequestParam(required = false) UserRole role
    ) throws Exception {

        List<User> employees = employeeService.findStoreEmployee(storeId, role);
        return ResponseEntity.ok(employees);
    }

    // Find Branch Employees
    @GetMapping("/branch/{branchId}")
    public ResponseEntity<List<User>> findBranchEmployee(
            @PathVariable Long branchId,
            @RequestParam(required = false) UserRole role
    ) throws Exception {

        List<User> employees = employeeService.findBranchEmployee(branchId, role);
        return ResponseEntity.ok(employees);
    }
}