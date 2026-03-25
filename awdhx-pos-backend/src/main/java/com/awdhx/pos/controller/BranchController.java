package com.awdhx.pos.controller;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.BranchDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.BranchService;
import com.awdhx.pos.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/branches")
public class BranchController {

    private final BranchService branchService;
    private final UserService userService;

    public BranchController(BranchService branchService, UserService userService) {
        this.branchService = branchService;
        this.userService = userService;
    }

    // Create Branch
    @PostMapping
    public ResponseEntity<BranchDto> createBranch(@RequestBody BranchDto branchDto) throws Exception, UserException {
        BranchDto createdBranch = branchService.createBranch(branchDto);
        return ResponseEntity.ok(createdBranch);
    }

    // Get Branch by Id
    @GetMapping("/{id}")
    public ResponseEntity<BranchDto> getBranchById(@PathVariable Long id) throws Exception {

        BranchDto branch = branchService.getBranchById(id);

        return ResponseEntity.ok(branch);
    }

    // Update Branch
    @PutMapping("/{id}")
    public ResponseEntity<BranchDto> updateBranch(
            @PathVariable Long id,
            @RequestBody BranchDto branchDto
    ) throws Exception, UserException {

        BranchDto updatedBranch = branchService.updateBranch(id, branchDto);
        return ResponseEntity.ok(updatedBranch);
    }

    // Delete Branch
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteBranch(@PathVariable Long id) throws Exception {

        branchService.deleteBranch(id);
        ApiResponse response=new ApiResponse();
        response.setMessage("Branch deleted successfully");
        return ResponseEntity.ok(response);
    }



    // Get all branches of a store
    @GetMapping("/store/{storeId}")
    public ResponseEntity<List<BranchDto>> getBranchesByStore(@PathVariable Long storeId) {

        List<BranchDto> branches = branchService.getAllBranchesByStoreId(storeId);

        return ResponseEntity.ok(branches);
    }
}