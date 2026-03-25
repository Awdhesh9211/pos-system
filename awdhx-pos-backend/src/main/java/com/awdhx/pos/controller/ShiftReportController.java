package com.awdhx.pos.controller;

import com.awdhx.pos.exception.UserException;
import com.awdhx.pos.payload.dto.ShiftReportDto;
import com.awdhx.pos.service.ShiftReportService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/shift-reports")
public class ShiftReportController {

    private final ShiftReportService shiftReportService;

    public ShiftReportController(ShiftReportService shiftReportService) {
        this.shiftReportService = shiftReportService;
    }

    // START SHIFT
    @PostMapping("/start")
    public ResponseEntity<ShiftReportDto> startShift(
            @RequestParam Long cashierId,
            @RequestParam Long branchId
    ) throws Exception, UserException {

        ShiftReportDto report = shiftReportService.startShift(
                cashierId,
                branchId,
                LocalDateTime.now()
        );

        return ResponseEntity.ok(report);
    }


    // END SHIFT
    @PostMapping("/end/{shiftReportId}")
    public ResponseEntity<ShiftReportDto> endShift(
            @PathVariable Long shiftReportId
    ) throws Exception, UserException {

        ShiftReportDto report = shiftReportService.endShift(
                shiftReportId,
                LocalDateTime.now()
        );

        return ResponseEntity.ok(report);
    }


    // GET SHIFT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<ShiftReportDto> getShiftReportById(
            @PathVariable Long id
    ) throws Exception {

        return ResponseEntity.ok(
                shiftReportService.getShiftReportById(id)
        );
    }


    // GET ALL SHIFT REPORTS
    @GetMapping
    public ResponseEntity<List<ShiftReportDto>> getAllShiftReports() {

        return ResponseEntity.ok(
                shiftReportService.getAllShiftReports()
        );
    }


    // GET SHIFT REPORT BY BRANCH
    @GetMapping("/branch/{branchId}")
    public ResponseEntity<List<ShiftReportDto>> getShiftReportsByBranchId(
            @PathVariable Long branchId
    ) {

        return ResponseEntity.ok(
                shiftReportService.getShiftReportsByBranchId(branchId)
        );
    }


    // GET SHIFT REPORT BY CASHIER
    @GetMapping("/cashier/{cashierId}")
    public ResponseEntity<List<ShiftReportDto>> getShiftReportsByCashierId(
            @PathVariable Long cashierId
    ) {

        return ResponseEntity.ok(
                shiftReportService.getShiftReportsByCashierId(cashierId)
        );
    }


    // CURRENT SHIFT PROGRESS
    @GetMapping("/current")
    public ResponseEntity<ShiftReportDto> getCurrentShiftProgress(
            @RequestParam Long cashierId
    ) throws Exception, UserException {

        return ResponseEntity.ok(
                shiftReportService.getCurrentShiftProgress(cashierId)
        );
    }


    // SHIFT REPORT BY DATE
    @GetMapping("/cashier/{cashierId}/by-date")
    public ResponseEntity<ShiftReportDto> getShiftByCashierAndDate(
            @PathVariable Long cashierId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDateTime date
    ) throws Exception, UserException {



        return ResponseEntity.ok(
                shiftReportService.getShiftByCashierAndDate(cashierId, date)
        );
    }

}