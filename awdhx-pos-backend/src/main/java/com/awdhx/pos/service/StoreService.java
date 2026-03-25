package com.awdhx.pos.service;

import com.awdhx.pos.domain.StoreStatus;
import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.StoreDto;

import java.util.List;

public interface StoreService {
    StoreDto createStore(StoreDto storeDto, User user) throws UserException;
    StoreDto getStoreById(Long id) throws Exception;
    List<StoreDto> getAllStores();
    Store getStoreByAdmin() throws UserException;
    StoreDto updateStore(Long id,StoreDto storeDto) throws UserException, Exception;
    void deleteStore(Long id) throws UserException;
    StoreDto getStoreByEmployee() throws UserException;

    StoreDto moderateStore(Long id, StoreStatus status) throws Exception;
}
