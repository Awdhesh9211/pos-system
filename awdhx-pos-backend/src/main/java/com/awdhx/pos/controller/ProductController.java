package com.awdhx.pos.controller;


import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.UserMapper;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.ProductDto;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.ProductService;
import com.awdhx.pos.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final UserService userService;

    public ProductController(ProductService productService, UserService userService) {
        this.productService = productService;
        this.userService = userService;
    }

    // CREATE PRODUCT
    @PostMapping
    public ResponseEntity<ProductDto> createProduct(
            @RequestBody ProductDto productDto,
            @RequestHeader("Authorization") String jwt
    ) throws Exception, UserException {

        User user= userService.getUserFromJwtToken(jwt);

        ProductDto createdProduct = productService.createProduct(
                productDto,
                user
        );

        return ResponseEntity.ok(createdProduct);
    }

    // UPDATE PRODUCT
    @PutMapping("/{id}")
    public ResponseEntity<ProductDto> updateProduct(
            @PathVariable Long id,
            @RequestBody ProductDto productDto,
            @RequestHeader("Authorization") String jwt
    ) throws Exception, UserException {

        User user = userService.getUserFromJwtToken(jwt);

        ProductDto updatedProduct = productService.updateProduct(
                id,
                productDto,
                user
        );

        return ResponseEntity.ok(updatedProduct);
    }

    // DELETE PRODUCT
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteProduct(
            @PathVariable Long id,
            @RequestHeader("Authorization") String jwt
    ) throws Exception, UserException {

        User user = userService.getUserFromJwtToken(jwt);

        productService.deleteProduct(id, user);
        ApiResponse response=new ApiResponse();
        response.setMessage("Deleted Successfully");

        return ResponseEntity.ok(response);
    }

    // GET PRODUCTS BY STORE
    @GetMapping("/store/{storeId}")
    public ResponseEntity<List<ProductDto>> getProductsByStoreId(
            @PathVariable Long storeId
    ) {

        List<ProductDto> products = productService.getProductsByStoreId(storeId);

        return ResponseEntity.ok(products);
    }

    // SEARCH PRODUCT
    @GetMapping("/store/{storeId}/search")
    public ResponseEntity<List<ProductDto>> searchProducts(
            @PathVariable Long storeId,
            @RequestParam String keyword
    ) {

        List<ProductDto> products = productService.searchByKeyword(storeId, keyword);

        return ResponseEntity.ok(products);
    }
}
