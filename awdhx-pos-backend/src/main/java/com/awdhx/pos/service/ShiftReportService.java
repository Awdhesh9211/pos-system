package com.awdhx.pos.service;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.ShiftReportDto;

import java.time.LocalDateTime;
import java.util.List;

public interface ShiftReportService {

    ShiftReportDto startShift(Long cashierId, Long branchId, LocalDateTime shiftStart) throws UserException, Exception;
    ShiftReportDto endShift(Long shiftReportId,LocalDateTime shiftEnd) throws UserException, Exception;
    ShiftReportDto getShiftReportById(Long id) throws Exception;
    List<ShiftReportDto> getAllShiftReports();
    List<ShiftReportDto> getShiftReportsByBranchId(Long branchId);
    List<ShiftReportDto> getShiftReportsByCashierId(Long cashierId);

    ShiftReportDto getCurrentShiftProgress(Long cashierId) throws UserException, Exception;
    ShiftReportDto getShiftByCashierAndDate(Long cashierId,LocalDateTime date) throws UserException, Exception;

}
