package com.awdhx.pos.controller;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.RefundDto;
import com.awdhx.pos.payload.response.ApiResponse;
import com.awdhx.pos.service.RefundService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/refunds")
public class RefundController {

    private final RefundService refundService;

    public RefundController(RefundService refundService) {
        this.refundService = refundService;
    }

    // Create Refund
    @PostMapping
    public ResponseEntity<RefundDto> createRefund(@RequestBody RefundDto refundDto) throws Exception, UserException {
        RefundDto createdRefund = refundService.createRefund(refundDto);
        return ResponseEntity.ok(createdRefund);
    }

    // Get All Refunds
    @GetMapping
    public ResponseEntity<List<RefundDto>> getAllRefunds() {
        List<RefundDto> refunds = refundService.getAllrefunds();
        return ResponseEntity.ok(refunds);
    }

    // Get Refund by ID
    @GetMapping("/{refundId}")
    public ResponseEntity<RefundDto> getRefundById(@PathVariable Long refundId) throws Exception {
        RefundDto refund = refundService.getRefundById(refundId);
        return ResponseEntity.ok(refund);
    }

    // Get Refunds by Cashier
    @GetMapping("/cashier/{cashierId}")
    public ResponseEntity<List<RefundDto>> getRefundByCashier(@PathVariable Long cashierId) {
        List<RefundDto> refunds = refundService.getRefundByCashier(cashierId);
        return ResponseEntity.ok(refunds);
    }

    // Get Refunds by Branch
    @GetMapping("/branch/{branchId}")
    public ResponseEntity<List<RefundDto>> getRefundByBranch(@PathVariable Long branchId) {
        List<RefundDto> refunds = refundService.getRefundByBranch(branchId);
        return ResponseEntity.ok(refunds);
    }

    // Get Refunds by Shift Report
    @GetMapping("/shift/{shiftReportId}")
    public ResponseEntity<List<RefundDto>> getRefundByShiftReport(@PathVariable Long shiftReportId) {
        List<RefundDto> refunds = refundService.getRefundByShiftReport(shiftReportId);
        return ResponseEntity.ok(refunds);
    }

    // Get Refunds by Cashier and Date Range
    @GetMapping("/cashier/{cashierId}/range")
    public ResponseEntity<List<RefundDto>> getRefundByCashierAndDateRange(
            @PathVariable Long cashierId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate
    ) throws UserException {

        List<RefundDto> refunds =
                refundService.getRefundByCashierAndDateRange(cashierId, startDate, endDate);

        return ResponseEntity.ok(refunds);
    }

    // Delete Refund
    @DeleteMapping("/{refundId}")
    public ResponseEntity<ApiResponse> deleteRefund(@PathVariable Long refundId) throws Exception {
        refundService.deleteRefund(refundId);
        ApiResponse response=new ApiResponse();
        response.setMessage("Refund deleted successfully");
        return ResponseEntity.ok(response);
    }
}