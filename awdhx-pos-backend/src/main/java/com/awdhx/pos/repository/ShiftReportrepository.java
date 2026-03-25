package com.awdhx.pos.repository;

import com.awdhx.pos.modal.ShiftReport;
import com.awdhx.pos.modal.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ShiftReportrepository  extends JpaRepository<ShiftReport,Long> {
    List<ShiftReport> findByCashierId(Long cashierId);
    List<ShiftReport> findByBranchId(Long branchId);

    Optional<ShiftReport> findTopByCashierAndShiftEndIsNullOrderByShiftStartDesc(User cashier);
    Optional<ShiftReport> findByCashierAndShiftStartBetween(
            User cashier,
            LocalDateTime start,
            LocalDateTime end
    );
}
