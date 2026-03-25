package com.awdhx.pos.service;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.RefundDto;

import java.time.LocalDateTime;
import java.util.List;

public interface RefundService {
    RefundDto createRefund(RefundDto refund) throws UserException, Exception;
    List<RefundDto> getAllrefunds();
    List<RefundDto> getRefundByCashier(Long cashierId);
    List<RefundDto> getRefundByBranch(Long branchId);
    List<RefundDto> getRefundByShiftReport(Long shiftReportId);
    List<RefundDto> getRefundByCashierAndDateRange(
            Long cashierId,
            LocalDateTime startDate,
            LocalDateTime endDate
    ) throws UserException;
    RefundDto getRefundById(Long refundId) throws Exception;
    //only super admin not deleted in real case
    void deleteRefund(Long refundId) throws Exception;
}
