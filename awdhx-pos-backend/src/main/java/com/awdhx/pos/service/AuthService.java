package com.awdhx.pos.service;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.payload.response.AuthResponse;

public interface AuthService {

    AuthResponse signup(UserDto userDto) throws UserException;
    AuthResponse login(UserDto userDto) throws UserException;
}
