package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.Branch;
import com.awdhx.pos.payload.dto.BranchDto;

public class BranchMapper {

    public static BranchDto toDto(Branch branch) {

        if (branch == null) {
            return null;
        }

        return BranchDto.builder()
                .id(branch.getId())
                .name(branch.getName())
                .address(branch.getAddress())
                .phone(branch.getPhone())
                .email(branch.getEmail())
                .workingDays(branch.getWorkingDays())
                .openTime(branch.getOpenTime())
                .closeTime(branch.getCloseTime())
                .store(branch.getStore()!=null?StoreMapper.toDTO(branch.getStore()):null)
                .storeId(branch.getStore() != null ? branch.getStore().getId() : null)
                .manager(UserMapper.toDTO(branch.getManager()))
                .createdAt(branch.getCreatedAt())
                .updatedAt(branch.getUpdatedAt())
                .build();
    }

    public static Branch toEntity(BranchDto branchDto) {

        if (branchDto == null) {
            return null;
        }

        Branch branch = Branch.builder()
                .id(branchDto.getId())
                .name(branchDto.getName())
                .address(branchDto.getAddress())
                .phone(branchDto.getPhone())
                .email(branchDto.getEmail())
                .workingDays(branchDto.getWorkingDays())
                .openTime(branchDto.getOpenTime())
                .closeTime(branchDto.getCloseTime())
                .store(StoreMapper.toEntity(branchDto.getStore()))
                .manager(UserMapper.toEntity(branchDto.getManager()))
                .createdAt(branchDto.getCreatedAt())
                .updatedAt(branchDto.getUpdatedAt())
                .build();

        return branch;
    }
}
