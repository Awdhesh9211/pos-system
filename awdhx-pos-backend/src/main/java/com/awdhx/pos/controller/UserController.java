package com.awdhx.pos.controller;


import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.UserMapper;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.service.UserService;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
public class UserController {


    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserDto> getUserProfile(
            @RequestHeader("Authorization") String jwt
    ) throws UserException {
        return ResponseEntity.ok(UserMapper.toDTO(userService.getUserFromJwtToken(jwt)));
    }

    @GetMapping("/{id}")
    public UserDto getUserByid(@PathVariable("id") Long id) throws UserException {
        return userService. getUserById(id);
    }
}
