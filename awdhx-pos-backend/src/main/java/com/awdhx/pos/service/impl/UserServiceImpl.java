package com.awdhx.pos.service.impl;

import com.awdhx.pos.configuration.JwtProvider;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.UserMapper;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.repository.UserRepository;
import com.awdhx.pos.service.UserService;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final JwtProvider jwtProvider;

    public UserServiceImpl(UserRepository userRepository, JwtProvider jwtProvider) {
        this.userRepository = userRepository;
        this.jwtProvider = jwtProvider;
    }

    @Override
    public User getUserFromJwtToken(String token) throws UserException {
        String email= jwtProvider.getEmailFromToken(token);
        User user = userRepository.findByEmail(email);

        if(user == null){
            throw new UserException("Invalid Token");
        }
        return user;
    }

    @Override
    public UserDto getUserById(Long id) throws UserException {
        User user= userRepository.findById(id)
                .orElse(null);
        if(user==null){
            throw new UserException("User Not Found");
        }
        return UserMapper.toDTO(user);
    }

    @Override
    public User getCurrentUser() throws UserException {
        String email= SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email);

        if(user == null){
            throw new UserException("User Not Found");
        }
        return user;
    }

    @Override
    public UserDto getUserByEmail(String email) throws UserException {
        User user = userRepository.findByEmail(email);

        if(user == null){
            throw new UserException("Invalid Token");
        }
        return UserMapper.toDTO(user);
    }



    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(user->UserMapper.toDTO(user))
                .toList();
    }
}
