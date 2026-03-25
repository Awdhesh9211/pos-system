package com.awdhx.pos.repository;

import com.awdhx.pos.modal.Branch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BranchRepository  extends JpaRepository<Branch,Long> {
        List<Branch> findByStoreId(Long storeId);
}
