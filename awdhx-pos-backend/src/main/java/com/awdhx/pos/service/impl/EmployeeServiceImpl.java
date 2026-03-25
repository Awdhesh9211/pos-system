package com.awdhx.pos.service.impl;

import com.awdhx.pos.domain.UserRole;
import com.awdhx.pos.mapper.UserMapper;
import com.awdhx.pos.modal.Branch;
import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.repository.BranchRepository;
import com.awdhx.pos.repository.StoreRepository;
import com.awdhx.pos.repository.UserRepository;
import com.awdhx.pos.service.EmployeeService;
import org.springframework.expression.ExpressionException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final UserRepository userRepository;
    private final StoreRepository storeRepository;
    private final BranchRepository branchRepository;
    private final PasswordEncoder passwordEncoder;

    public EmployeeServiceImpl(UserRepository userRepository, StoreRepository storeRepository, BranchRepository branchRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.storeRepository = storeRepository;
        this.branchRepository = branchRepository;
        this.passwordEncoder = passwordEncoder;
    }


    @Override
    public UserDto createStoreEmployee(UserDto employee, Long storeId) throws Exception {
        //store
        Store store=storeRepository.findById(storeId).orElseThrow(()->new Exception("store not found"));
        Branch branch=null;
        if(employee.getRole()==UserRole.ROLE_BRANCH_MANAGER){
            if(employee.getBranchId()==null){
                throw new Exception("Branch Id required to create a branch manager");
            }
            branch=branchRepository.findById(employee.getBranchId()).orElseThrow(
                    ()->new Exception("Branch not found..")
            );
        }
        User user= UserMapper.toEntity(employee);
        user.setStore(store);
        user.setBranch(branch);
        user.setPassword(passwordEncoder.encode(employee.getPassword()));
        if(employee.getRole()==UserRole.ROLE_BRANCH_MANAGER && branch != null){
            branch.setManager(user);
            branchRepository.save(branch);
        }
        user=userRepository.save(user);
        return UserMapper.toDTO(user);
    }

    @Override
    public UserDto createBranchEmployee(UserDto employee, Long branchId) throws Exception {
        Branch branch=branchRepository.findById(branchId).orElseThrow(
                ()->new Exception("Branch not found..")
        );
        if(employee.getRole()!=UserRole.ROLE_BRANCH_CASHIER ||
           employee.getRole()!=UserRole.ROLE_BRANCH_MANAGER){
            User user=UserMapper.toEntity(employee);
            user.setBranch(branch);
            user.setPassword(passwordEncoder.encode(employee.getPassword()));
            return UserMapper.toDTO(userRepository.save(user));
        }
        throw new Exception("branch role not supported...");
    }

    @Override
    public User updateEmployee(Long employeeId, UserDto employee) throws Exception {
        User userExist=userRepository.findById(employeeId).orElseThrow(()->new Exception("User Not found"));
        Branch branch=branchRepository.findById(employee.getBranchId()).orElseThrow(
                ()->new Exception("Branch not found..")
        );
        Optional.ofNullable(employee.getFullName())
                .ifPresent(userExist::setFullName);

        Optional.ofNullable(employee.getEmail())
                .ifPresent(userExist::setEmail);

        Optional.ofNullable(employee.getPhone())
                .ifPresent(userExist::setPhone);

        Optional.ofNullable(employee.getPassword())
                .ifPresent(userExist::setPassword);

        Optional.ofNullable(employee.getRole())
                .ifPresent(userExist::setRole);

        Optional.ofNullable(branch)
                .ifPresent(userExist::setBranch);

        return userRepository.save(userExist);
    }

    @Override
    public void deleteEmployee(Long employeeId) throws Exception {
        User employee=userRepository.findById(employeeId).orElseThrow(()->new Exception("Employee Not Found"));
        userRepository.delete(employee);
    }

    @Override
    public List<User> findStoreEmployee(Long storeId,UserRole role) throws Exception {
        Store store=storeRepository.findById(storeId).orElseThrow(()->new Exception("Store not found"));
        return userRepository.findByStore(store).stream()
                .filter(user->role==null || user.getRole().equals(role))
                .collect(Collectors.toList());
    }

    @Override
    public List<User> findBranchEmployee(Long branchId, UserRole role) throws Exception {
        branchRepository.findById(branchId).orElseThrow(
                ()->new Exception("Branch not found..")
        );
        return userRepository.findByBranchId(branchId).stream()
                .filter(user->role==null || user.getRole().equals(role))
                .collect(Collectors.toList());
    }
}
