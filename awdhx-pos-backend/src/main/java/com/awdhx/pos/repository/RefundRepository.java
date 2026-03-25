package com.awdhx.pos.repository;

import com.awdhx.pos.modal.Refund;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface RefundRepository extends JpaRepository<Refund,Long> {

    List<Refund> findByCashierIdAndCreatedAtBetween(
            Long cashierId,
            LocalDateTime start,
            LocalDateTime end
    );
    List<Refund> findByCashierId(Long cashierId);
    List<Refund> findByShiftReportId(Long id);
    List<Refund> findByBranchId(Long branchId);
}
