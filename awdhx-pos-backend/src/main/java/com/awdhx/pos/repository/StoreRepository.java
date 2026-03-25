package com.awdhx.pos.repository;

import com.awdhx.pos.modal.Store;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StoreRepository extends JpaRepository<Store , Long> {
    Store findByStoreAdminId(Long adminId);
}
