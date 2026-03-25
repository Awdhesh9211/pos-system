package com.awdhx.pos.service;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.BranchDto;

import java.util.List;

public interface BranchService  {

    BranchDto createBranch(BranchDto branchDto) throws UserException;
    BranchDto updateBranch(Long id,BranchDto branchDto) throws Exception;
    void deleteBranch(Long id) throws Exception;
    List<BranchDto> getAllBranchesByStoreId(Long storeId);
    BranchDto getBranchById(Long id) throws Exception;
}
