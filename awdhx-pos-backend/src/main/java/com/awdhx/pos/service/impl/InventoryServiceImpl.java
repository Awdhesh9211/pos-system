package com.awdhx.pos.service.impl;

import com.awdhx.pos.mapper.InventoryMapper;
import com.awdhx.pos.modal.Branch;
import com.awdhx.pos.modal.Inventory;
import com.awdhx.pos.modal.Product;
import com.awdhx.pos.payload.dto.InventoryDto;
import com.awdhx.pos.repository.BranchRepository;
import com.awdhx.pos.repository.InventoryRepository;
import com.awdhx.pos.repository.ProductRepository;
import com.awdhx.pos.service.InventoryService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InventoryServiceImpl implements InventoryService {

    private final InventoryRepository inventoryRepository;
    private final BranchRepository branchRepository;
    private final ProductRepository productRepository;

    public InventoryServiceImpl(InventoryRepository inventoryRepository, BranchRepository branchRepository, ProductRepository productRepository) {
        this.inventoryRepository = inventoryRepository;
        this.branchRepository = branchRepository;
        this.productRepository = productRepository;
    }


    @Override
    public InventoryDto createInventory(InventoryDto inventoryDto) throws Exception {
        Branch exitingBranch=branchRepository.findById(inventoryDto.getBranchId()).orElseThrow(()->new Exception("branch not found"));
        Product product=productRepository.findById(inventoryDto.getProductId()).orElseThrow(()->new Exception("product not found"));

        Inventory inventory= InventoryMapper.toEntity(inventoryDto,exitingBranch,product);
        inventory=inventoryRepository.save(inventory);
        return InventoryMapper.toDto(inventory);
    }

    @Override
    public InventoryDto updateInventory(Long id,InventoryDto inventoryDto) throws Exception {
        Inventory inventory=inventoryRepository.findById(id).orElseThrow(()->new Exception("inventory not found not found"));
        inventory.setQuantity(inventoryDto.getQuantity());
        inventory.setLastUpdate(LocalDateTime.now());
        inventory=inventoryRepository.save(inventory);
        return InventoryMapper.toDto(inventory);
    }

    @Override
    public void deleteInventory(Long id) throws Exception {
        Inventory inventory=inventoryRepository.findById(id).orElseThrow(()->new Exception("inventory not found not found"));
        inventoryRepository.delete(inventory);
    }

    @Override
    public InventoryDto getInventoreyById(Long id) throws Exception {
        Inventory inventory=inventoryRepository.findById(id).orElseThrow(()->new Exception("inventory not found not found"));
        return InventoryMapper.toDto(inventory);
    }

    @Override
    public InventoryDto getInventoryByProductIdAndBranchId(Long productId, Long branchId) {
        Inventory inventory=inventoryRepository.findByProductIdAndBranchId(productId,branchId);
        return InventoryMapper.toDto(inventory);
    }

    @Override
    public List<InventoryDto> getAllInventoryByBranchId(Long branchId) {
        return inventoryRepository.findByBranchId(branchId).stream()
                .map(InventoryMapper::toDto)
                .collect(Collectors.toList());
    }
}
