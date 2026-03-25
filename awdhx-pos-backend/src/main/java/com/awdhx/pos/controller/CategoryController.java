package com.awdhx.pos.controller;


import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.CategoryDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.CategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.w3c.dom.stylesheets.LinkStyle;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private  final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // CREATE CATEGORY
    @PostMapping
    public ResponseEntity<CategoryDto> createCategory(@RequestBody CategoryDto dto)
            throws Exception, UserException {

        CategoryDto category = categoryService.crateCategory(dto);
        return ResponseEntity.ok(category);
    }

    // GET CATEGORY BY STORE
    @GetMapping("/store/{storeId}")
    public ResponseEntity<List<CategoryDto>> getCategoriesByStore(@PathVariable Long storeId) {

        List<CategoryDto> categories = categoryService.getCategoriesByStore(storeId);
        return ResponseEntity.ok(categories);
    }

    // UPDATE CATEGORY
    @PutMapping("/{id}")
    public ResponseEntity<CategoryDto> updateCategory(
            @PathVariable Long id,
            @RequestBody CategoryDto dto
    ) throws Exception, UserException {

        CategoryDto category = categoryService.updateCategory(id, dto);
        return ResponseEntity.ok(category);
    }

    // DELETE CATEGORY
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteCategory(@PathVariable Long id)
            throws Exception, UserException {

        categoryService.deleteCategory(id);
        ApiResponse response=new ApiResponse();
        response.setMessage("Category Deleted Successfully");
        return ResponseEntity.ok(response);
    }

}
