package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;


public class UserMapper {

    public static UserDto toDTO(User savedUser){
        UserDto userDto=new UserDto();
        if(savedUser.getId()!=null) {
            userDto.setId(savedUser.getId());
        }
        userDto.setEmail(savedUser.getEmail());
        userDto.setRole(savedUser.getRole());
        userDto.setFullName(savedUser.getFullName());
        userDto.setPhone(savedUser.getPhone());
        userDto.setStoreId(savedUser.getStore()!=null?savedUser.getStore().getId():null);
        userDto.setBranchId(savedUser.getBranch()!=null?savedUser.getBranch().getId():null);
        userDto.setCreatedAt(savedUser.getCreatedAt());
        userDto.setLastLogin(savedUser.getLastLogin());
        userDto.setUpdatedAt(savedUser.getUpdatedAt());

        return userDto;
    }

    public static User toEntity(UserDto userDto) {
        User user=new User();
        user.setEmail(userDto.getEmail());
        user.setPassword(userDto.getPassword());
        user.setRole(userDto.getRole());
        user.setFullName(userDto.getFullName());
        user.setPhone(userDto.getPhone());
        user.setStore(StoreMapper.toEntity(userDto.getStore()));
        user.setCreatedAt(userDto.getCreatedAt());
        user.setLastLogin(userDto.getLastLogin());
        user.setUpdatedAt(userDto.getUpdatedAt());

        return user;
    }
}
