package com.awdhx.pos.service.impl;

import com.awdhx.pos.domain.UserRole;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.CategoryMapper;
import com.awdhx.pos.mapper.UserMapper;
import com.awdhx.pos.modal.Category;
import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.CategoryDto;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.repository.CategoryRepository;
import com.awdhx.pos.repository.StoreRepository;
import com.awdhx.pos.service.CategoryService;
import com.awdhx.pos.service.UserService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final UserService userService;
    private final StoreRepository storeRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository, UserService userService, StoreRepository storeRepository) {
        this.categoryRepository = categoryRepository;
        this.userService = userService;
        this.storeRepository = storeRepository;
    }


    @Override
    public CategoryDto crateCategory(CategoryDto categoryDto) throws UserException, Exception {
        User user = userService.getCurrentUser();
        Store store=storeRepository.findById(user.getStore().getId()).get();
        if(store == null){
            throw new Exception("Store not Found...");
        }

        checkAuthority(user,store);

        Category category=Category.builder()
                .store(store)
                .name(categoryDto.getName())
                .build();
        category=categoryRepository.save(category);

        return CategoryMapper.toDto(category);
    }

    @Override
    public List<CategoryDto> getCategoriesByStore(Long storeId) {
        return categoryRepository.findByStoreId(storeId).stream()
                .map(CategoryMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryDto updateCategory(Long id, CategoryDto dto) throws Exception, UserException {
        Category category=categoryRepository.findById(id).orElseThrow(()-> new Exception("category not exist..."));
        User user =userService.getCurrentUser();
        checkAuthority(user,category.getStore());
        category.setName(dto.getName());
        return CategoryMapper.toDto(categoryRepository.save(category));
    }

    @Override
    public void deleteCategory(Long id) throws Exception, UserException {
        Category category=categoryRepository.findById(id).orElseThrow(()-> new Exception("category not exist..."));
        User user=userService.getCurrentUser();
        checkAuthority(user,category.getStore());
        categoryRepository.delete(category);
    }

    private void checkAuthority(User user,Store store) throws Exception {
        boolean isAdmin=user.getRole().equals(UserRole.USER_ADMIN);
        boolean isManager=user.getRole().equals(UserRole.ROLE_STORE_MANAGER);
        boolean isSameStore=user.equals(store.getStoreAdmin());

        if(!(isAdmin && isSameStore) && !isManager){
            throw new Exception("You Dont have a Permission");
        }


    }
}
