package com.awdhx.pos.service.impl;

import com.awdhx.pos.configuration.JwtProvider;
import com.awdhx.pos.domain.UserRole;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.UserMapper;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.UserDto;
import com.awdhx.pos.payload.response.AuthResponse;
import com.awdhx.pos.repository.UserRepository;
import com.awdhx.pos.service.AuthService;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Collection;

@Service
public class AuthServiceImple implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;
    private final CustomUserImaplementation customUserImaplementation;

    public AuthServiceImple(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtProvider jwtProvider, CustomUserImaplementation customUserImaplementation) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtProvider = jwtProvider;
        this.customUserImaplementation = customUserImaplementation;
    }

    @Override
    public AuthResponse signup(UserDto userDto) throws UserException {
        User user=userRepository.findByEmail(userDto.getEmail());
        if(user != null){
            throw new UserException("User Already exist");
        }
        if(userDto.getRole().equals(UserRole.USER_ADMIN)){
            throw new UserException("Admin Role is not allowed ");
        }

        User newUser=new User();
        newUser.setEmail(userDto.getEmail());
        newUser.setPassword(passwordEncoder.encode(userDto.getPassword()));
        newUser.setRole(userDto.getRole());
        newUser.setFullName(userDto.getFullName());
        newUser.setPhone(userDto.getPhone());

        newUser.setCreatedAt(LocalDateTime.now());
        newUser.setLastLogin(LocalDateTime.now());
        newUser.setUpdatedAt(LocalDateTime.now());

        User saveduser=userRepository.save(newUser);

        Authentication authentication=new UsernamePasswordAuthenticationToken(userDto.getEmail(),userDto.getPassword());
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt= jwtProvider.generateToken(authentication);
        AuthResponse response=new AuthResponse();

        response.setJwt(jwt);
        response.setMessage("Registered Successfully !");
        response.setUser(UserMapper.toDTO(saveduser));
        return response;
    }

    @Override
    public AuthResponse login(UserDto userDto) throws UserException {
        String email= userDto.getEmail();
        String password= userDto.getPassword();

        Authentication authentication=authentication(email,password);
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt= jwtProvider.generateToken(authentication);

        User user =userRepository.findByEmail(email);
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        AuthResponse response=new AuthResponse();

        response.setJwt(jwt);
        response.setMessage("Registered Successfully !");
        response.setUser(UserMapper.toDTO(user));
        return response;
    }

    private Authentication authentication(String email, String password) throws UserException {
        try {
            UserDetails userDetails = customUserImaplementation.loadUserByUsername(email);

            if (!passwordEncoder.matches(password, userDetails.getPassword())) {
                throw new UserException("Invalid credentials");
            }

            return new UsernamePasswordAuthenticationToken(
                    userDetails,
                    null,
                    userDetails.getAuthorities()
            );

        } catch (UserException e) {
            throw new UserException("User not found");
        }

    }
}
