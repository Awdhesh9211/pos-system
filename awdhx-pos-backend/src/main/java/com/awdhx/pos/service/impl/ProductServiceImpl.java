package com.awdhx.pos.service.impl;

import com.awdhx.pos.mapper.ProductMapper;
import com.awdhx.pos.modal.Category;
import com.awdhx.pos.modal.Product;
import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.ProductDto;
import com.awdhx.pos.repository.CategoryRepository;
import com.awdhx.pos.repository.ProductRepository;
import com.awdhx.pos.repository.StoreRepository;
import com.awdhx.pos.service.ProductService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collector;
import java.util.stream.Collectors;


@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final StoreRepository storeRepository;
    private final CategoryRepository categoryRepository;

    public ProductServiceImpl(ProductRepository productRepository, StoreRepository storeRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.storeRepository = storeRepository;
        this.categoryRepository = categoryRepository;
    }


    @Override
    public ProductDto createProduct(ProductDto productDto, User user) throws Exception {
        Store store=storeRepository.findById(productDto.getStoreId()).get();
        if(store == null){
            throw new Exception("store not found...");
        }
        Category category=categoryRepository.findById(productDto.getCategory().getId())
                .orElseThrow(
                        ()->new Exception("Category not found")
                );
        Product product= ProductMapper.toEntity(productDto,store,category);
        product=productRepository.save(product);
        return ProductMapper.toDto(product);
    }

    @Override
    public ProductDto updateProduct(Long id, ProductDto productDto, User user) throws Exception {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new Exception("Product not found"));

        Category category=null;
        if(productDto.getCategory() != null ){
            category=categoryRepository.findById(productDto.getCategory().getId())
                    .orElseThrow(
                            ()->new Exception("Category not found")
                    );
        }

        Optional.ofNullable(productDto.getName())
                .ifPresent(product::setName);

        Optional.ofNullable(productDto.getSku())
                .ifPresent(product::setSku);

        Optional.ofNullable(productDto.getDescription())
                .ifPresent(product::setDescription);

        Optional.ofNullable(productDto.getMrp())
                .ifPresent(product::setMrp);

        Optional.ofNullable(productDto.getSellingPrice())
                .ifPresent(product::setSellingPrice);

        Optional.ofNullable(productDto.getBrand())
                .ifPresent(product::setBrand);

        Optional.ofNullable(productDto.getImage())
                .ifPresent(product::setImage);

        Optional.ofNullable(category)
                        .ifPresent(product::setCategory);

        product.setUpdatedAt(LocalDateTime.now());



        Product savedProduct = productRepository.save(product);

        return ProductMapper.toDto(savedProduct);
    }

    @Override
    public void deleteProduct(Long id, User user) throws Exception {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new Exception("Product not found"));
        productRepository.delete(product);
    }

    @Override
    public List<ProductDto> getProductsByStoreId(Long storeId) {
        return productRepository.findByStoreId(storeId).stream()
                .map(ProductMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchByKeyword(Long storeId, String keyword) {
        return productRepository.searchByKeyword(storeId,keyword).stream()
                .map(ProductMapper::toDto)
                .collect(Collectors.toList());
    }
}
