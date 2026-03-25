package com.awdhx.pos.service.impl;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.BranchMapper;
import com.awdhx.pos.mapper.StoreMapper;
import com.awdhx.pos.modal.Branch;
import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.BranchDto;
import com.awdhx.pos.repository.BranchRepository;
import com.awdhx.pos.repository.StoreRepository;
import com.awdhx.pos.service.BranchService;
import com.awdhx.pos.service.UserService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BranchServiceImpl implements BranchService {
    private final BranchRepository branchRepository;
    private final StoreRepository storeRepository;
    private final UserService userService;


    public BranchServiceImpl(BranchRepository branchRepository, StoreRepository storeRepository, UserService userService) {
        this.branchRepository = branchRepository;
        this.storeRepository = storeRepository;
        this.userService = userService;
    }

    @Override
    public BranchDto createBranch(BranchDto branchDto) throws UserException {
        User currentUser=userService.getCurrentUser();
        Store store=storeRepository.findByStoreAdminId(currentUser.getId());
        branchDto.setStore(StoreMapper.toDTO(store));
        Branch branch= BranchMapper.toEntity(branchDto);
        branch=branchRepository.save(branch);
        return BranchMapper.toDto(branch);
    }

    @Override
    public BranchDto updateBranch(Long id, BranchDto branchDto) throws Exception {
        Branch exitingBranch=branchRepository.findById(id).orElseThrow(()->new Exception("branch not found"));

        Optional.ofNullable(branchDto.getName())
                .ifPresent(exitingBranch::setName);
        Optional.ofNullable(branchDto.getWorkingDays())
                .ifPresent(exitingBranch::setWorkingDays);
        Optional.ofNullable(branchDto.getEmail())
                .ifPresent(exitingBranch::setEmail);
        Optional.ofNullable(branchDto.getPhone())
                .ifPresent(exitingBranch::setPhone);
        Optional.ofNullable(branchDto.getAddress())
                .ifPresent(exitingBranch::setAddress);
        Optional.ofNullable(branchDto.getOpenTime())
                .ifPresent(exitingBranch::setOpenTime);
        Optional.ofNullable(branchDto.getCloseTime())
                .ifPresent(exitingBranch::setCloseTime);

        exitingBranch.setUpdatedAt(LocalDateTime.now());

        exitingBranch=branchRepository.save(exitingBranch);
        return BranchMapper.toDto(exitingBranch);
    }

    @Override
    public void deleteBranch(Long id) throws Exception {
        Branch exitingBranch=branchRepository.findById(id).orElseThrow(()->new Exception("branch not found"));
        branchRepository.delete(exitingBranch);
    }

    @Override
    public List<BranchDto> getAllBranchesByStoreId(Long storeId) {
        return branchRepository.findByStoreId(storeId).stream()
                .map(BranchMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public BranchDto getBranchById(Long id) throws Exception {
        Branch exitingBranch=branchRepository.findById(id).orElseThrow(()->new Exception("branch not found"));
        return BranchMapper.toDto(exitingBranch);
    }
}
