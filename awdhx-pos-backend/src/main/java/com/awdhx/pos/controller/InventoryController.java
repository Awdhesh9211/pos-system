package com.awdhx.pos.controller;

import com.awdhx.pos.payload.dto.InventoryDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.InventoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventories")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    // Create Inventory
    @PostMapping
    public ResponseEntity<InventoryDto> createInventory(@RequestBody InventoryDto inventoryDto) throws Exception {

        InventoryDto inventory = inventoryService.createInventory(inventoryDto);

        return ResponseEntity.ok(inventory);
    }

    // Update Inventory
    @PutMapping("/{id}")
    public ResponseEntity<InventoryDto> updateInventory(
            @PathVariable Long id,
            @RequestBody InventoryDto inventoryDto
    ) throws Exception {

        InventoryDto inventory = inventoryService.updateInventory(id, inventoryDto);

        return ResponseEntity.ok(inventory);
    }

    // Delete Inventory
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteInventory(@PathVariable Long id) throws Exception {

        inventoryService.deleteInventory(id);
        ApiResponse response=new ApiResponse();
        response.setMessage("Inventory deleted successfully");
        return ResponseEntity.ok(response);
    }

    // Get Inventory By Id
    @GetMapping("/{id}")
    public ResponseEntity<InventoryDto> getInventoryById(@PathVariable Long id) throws Exception {

        InventoryDto inventory = inventoryService.getInventoreyById(id);

        return ResponseEntity.ok(inventory);
    }

    // Get Inventory by ProductId and BranchId
    @GetMapping("/product/{productId}/branch/{branchId}")
    public ResponseEntity<InventoryDto> getInventoryByProductAndBranch(
            @PathVariable Long productId,
            @PathVariable Long branchId
    ) {

        InventoryDto inventory = inventoryService.getInventoryByProductIdAndBranchId(productId, branchId);

        return ResponseEntity.ok(inventory);
    }

    // Get all inventory by BranchId
    @GetMapping("/branch/{branchId}")
    public ResponseEntity<List<InventoryDto>> getAllInventoryByBranch(@PathVariable Long branchId) {

        List<InventoryDto> inventories = inventoryService.getAllInventoryByBranchId(branchId);

        return ResponseEntity.ok(inventories);
    }
}