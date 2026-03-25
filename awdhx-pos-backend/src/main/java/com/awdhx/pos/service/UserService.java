package com.awdhx.pos.service;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;

import java.util.List;

public interface UserService {
    User getUserFromJwtToken(String token) throws UserException;
    User getCurrentUser() throws UserException;
    UserDto getUserByEmail(String email) throws UserException;
    UserDto getUserById(Long id) throws UserException;
    List<UserDto> getAllUsers();
}
