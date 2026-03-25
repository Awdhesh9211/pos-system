package com.awdhx.pos.service.impl;

import com.awdhx.pos.domain.StoreStatus;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.mapper.StoreMapper;
import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.StoreContact;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.StoreDto;
import com.awdhx.pos.repository.StoreRepository;
import com.awdhx.pos.repository.UserRepository;
import com.awdhx.pos.service.StoreService;
import com.awdhx.pos.service.UserService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;


@Service
public class StoreServiceImpl implements StoreService {

    private final StoreRepository storeRepository;
    private final UserRepository userRepository;
    private final UserService userService;


    public StoreServiceImpl(StoreRepository storeRepository, UserRepository userRepository, UserService userService) {
        this.storeRepository = storeRepository;
        this.userRepository = userRepository;
        this.userService = userService;
    }


    @Override
    public StoreDto createStore(StoreDto storeDto, User user) throws UserException {
//        System.out.println("storeDto "+storeDto);
//        User currentUser=userService.getCurrentUser();
//        storeDto.setStoreAdmin(UserMapper.toDTO(currentUser));
//        Store store= StoreMapper.toEntity(storeDto);
//        return StoreMapper.toDTO(storeRepository.save(store));
        User currentUser = userService.getCurrentUser();
        // Step 1: Create Store
        Store store = StoreMapper.toEntity(storeDto);
        store.setStoreAdmin(currentUser);
        store = storeRepository.save(store);

        currentUser.setStore(store);
        userRepository.save(currentUser);

        return StoreMapper.toDTO(store);
    }

    @Override
    public StoreDto getStoreById(Long id) throws Exception {
        Store store=storeRepository.findById(id).orElseThrow(
                ()->new Exception("Store Not Found...")
        );
        return StoreMapper.toDTO(store);
    }

    @Override
    public List<StoreDto> getAllStores() {
        return storeRepository.findAll().stream()
                .map(StoreMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public Store getStoreByAdmin() throws UserException {
        User admin= userService.getCurrentUser();
        return storeRepository.findByStoreAdminId(admin.getId());
    }

    @Override
    public StoreDto updateStore(Long id, StoreDto storeDto) throws UserException, Exception {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new UserException("You don't have Permission to access this store ..");
        }
        
        Store store = storeRepository.findById(id).orElseThrow(
                () -> new Exception("Store Not Found...")
        );

        Optional.ofNullable(storeDto.getBrand())
                .ifPresent(store::setBrand);

        Optional.ofNullable(currentUser)
                .ifPresent(store::setStoreAdmin);

        Optional.ofNullable(storeDto.getDescription())
                .ifPresent(store::setDescription);

        Optional.ofNullable(storeDto.getStoreType())
                .ifPresent(store::setStoreType);

        Optional.ofNullable(storeDto.getStatus())
                .ifPresent(store::setStatus);

        Optional.ofNullable(storeDto.getContact())
                .map(c -> new StoreContact(
                        c.getAddress(),
                        c.getPhone(),
                        c.getEmail()
                ))
                .ifPresent(store::setContact);

        Optional.ofNullable(storeDto.getUpdatedAt())
                .ifPresent(store::setUpdatedAt);

        Optional.ofNullable(storeDto.getCreatedAt())
                .ifPresent(store::setCreatedAt);

        Store updatedStore=storeRepository.save(store);

        return StoreMapper.toDTO(updatedStore);
    }

    @Override
    public void deleteStore(Long id) throws UserException {
        try {
            Store store = storeRepository.findById(id).orElseThrow(
                    () -> new Exception("Store Not Found...")
            );
            List<User> users = userRepository.findByStore(store);
            for (User user : users) {
                user.setStore(null);
                userRepository.save(user);
            }
            storeRepository.delete(store);
        } catch (Exception e) {
            throw new UserException(e.getMessage());
        }
    }

    @Override
    public StoreDto getStoreByEmployee() throws UserException {
        User currentUser= userService.getCurrentUser();
        if(currentUser == null){
            throw new UserException("You don't have Permission to access this store ..");
        }
        Store store=storeRepository.findById(currentUser.getStore().getId()).get();
        return StoreMapper.toDTO(store);
    }

    @Override
    public StoreDto moderateStore(Long id, StoreStatus status) throws Exception {

        Store store=storeRepository.findById(id).orElseThrow(
                ()->new Exception("store not found ")
        );
        store.setStatus(status);
        Store updated=storeRepository.save(store);
        return StoreMapper.toDTO(updated);
    }
}
