package com.awdhx.pos.service;


import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.CategoryDto;

import java.util.List;

public interface CategoryService {
    CategoryDto crateCategory(CategoryDto categoryDto) throws UserException, Exception;
    List<CategoryDto> getCategoriesByStore(Long storeId);
    CategoryDto updateCategory(Long id,CategoryDto dto) throws Exception, UserException;
    void deleteCategory(Long id) throws Exception, UserException;
}
