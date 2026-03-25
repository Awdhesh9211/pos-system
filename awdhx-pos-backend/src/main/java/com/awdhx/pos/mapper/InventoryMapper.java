package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.Branch;
import com.awdhx.pos.modal.Inventory;
import com.awdhx.pos.modal.Product;
import com.awdhx.pos.payload.dto.InventoryDto;

public class InventoryMapper {

    public static InventoryDto toDto(Inventory inventory) {

        if (inventory == null) {
            return null;
        }

        return InventoryDto.builder()
                .id(inventory.getId())
                .branchId(inventory.getBranch().getId())
                .branch(BranchMapper.toDto(inventory.getBranch()))
                .product(ProductMapper.toDto(inventory.getProduct()))
                .productId(inventory.getProduct().getId())
                .quantity(inventory.getQuantity())
                .build();
    }

    public static Inventory toEntity(InventoryDto inventoryDto, Branch branch, Product product) {

        if (inventoryDto == null) {
            return null;
        }

        return Inventory.builder()
                .id(inventoryDto.getId())
                .branch(branch)
                .product(product)
                .quantity(inventoryDto.getQuantity())
                .build();
    }
}