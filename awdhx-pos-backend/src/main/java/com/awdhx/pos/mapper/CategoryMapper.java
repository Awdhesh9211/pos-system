package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.Category;
import com.awdhx.pos.payload.dto.CategoryDto;


public class CategoryMapper {

    public static CategoryDto toDto(Category category) {
        if (category == null) {
            return null;
        }

        return CategoryDto.builder()
                .id(category.getId())
                .name(category.getName())
                .storeId(category.getStore() == null ? null : category.getStore().getId())
                .build();
    }

//    public static Category toEntity(CategoryDto dto) {
//        if (dto == null) {
//            return null;
//        }
//        return Category.builder()
//                .id(dto.getId())
//                .name(dto.getName())
//                .store(dto.getStore())
//                .build();
//    }
}
