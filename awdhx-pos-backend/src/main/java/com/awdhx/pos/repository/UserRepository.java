package com.awdhx.pos.repository;

import com.awdhx.pos.modal.Store;
import com.awdhx.pos.modal.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User,Long> {
    User findByEmail(String username);
    List<User> findByStore(Store store);

    List<User> findByBranchId(Long branchId);
}
