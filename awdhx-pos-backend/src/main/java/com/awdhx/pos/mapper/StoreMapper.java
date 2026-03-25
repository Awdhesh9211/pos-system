package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.Store;
import com.awdhx.pos.payload.dto.StoreDto;

public class StoreMapper {

    public static StoreDto toDTO(Store store){
        StoreDto storeDto=new StoreDto();
        storeDto.setId(store.getId());
        storeDto.setBrand(store.getBrand());
        storeDto.setStoreAdmin(store.getStoreAdmin()!=null?UserMapper.toDTO(store.getStoreAdmin()):null);
        storeDto.setDescription(store.getDescription());
        storeDto.setStoreType(store.getStoreType());
        storeDto.setStatus(store.getStatus());
        storeDto.setContact(store.getContact());
        storeDto.setUpdatedAt(store.getUpdatedAt());
        storeDto.setCreatedAt(store.getCreatedAt());

        return storeDto;
    }

    public static Store toEntity(StoreDto storeDto){
        Store store=new Store();
        if(storeDto==null){
            return null;
        }
        if(storeDto.getId()!=null) {
            store.setId(storeDto.getId());
        }
        store.setBrand(storeDto.getBrand());
        store.setStoreAdmin(storeDto.getStoreAdmin()!=null?UserMapper.toEntity(storeDto.getStoreAdmin()):null);
        store.setDescription(storeDto.getDescription());
        store.setStoreType(storeDto.getStoreType());
        store.setStatus(storeDto.getStatus());
        store.setContact(storeDto.getContact());
        store.setUpdatedAt(storeDto.getUpdatedAt());
        store.setCreatedAt(storeDto.getCreatedAt());

        return store;
    }

}
