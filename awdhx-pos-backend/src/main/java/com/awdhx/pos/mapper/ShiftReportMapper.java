package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.ShiftReport;
import com.awdhx.pos.payload.dto.*;

import java.util.stream.Collectors;

public class ShiftReportMapper {

    public static ShiftReportDto toDto(ShiftReport shiftReport) {

        if (shiftReport == null) {
            return null;
        }

        return ShiftReportDto.builder()
                .id(shiftReport.getId())
                .shiftStart(shiftReport.getShiftStart())
                .shiftEnd(shiftReport.getShiftEnd())
                .totalSales(shiftReport.getTotalSales())
                .totalRefunds(shiftReport.getTotalRefunds())
                .netSale(shiftReport.getNetSale())
                .totalOrders(shiftReport.getTotalOrders())
                .cashier(UserMapper.toDTO(shiftReport.getCashier()))
                .cashierId(shiftReport.getCashier().getId())
                .branchId(shiftReport.getBranch().getId())
                .branch(BranchMapper.toDto(shiftReport.getBranch()))
                .paymentSummaries(shiftReport.getPaymentSummaries())
                .topSellingProducts(
                        shiftReport.getTopSellingProducts() == null ? null :
                                shiftReport.getTopSellingProducts()
                                        .stream()
                                        .map(ProductMapper::toDto)
                                        .collect(Collectors.toList())
                )
                .recentOrders(
                        shiftReport.getRecentOrders() == null ? null :
                                shiftReport.getRecentOrders()
                                        .stream()
                                        .map(OrderMapper::toDTO)
                                        .collect(Collectors.toList())
                )
                .refunds(
                        shiftReport.getRefunds() == null ? null :
                                shiftReport.getRefunds()
                                        .stream()
                                        .map(RefundMapper::toDto)
                                        .collect(Collectors.toList())
                )
                .build();
    }


//    public static ShiftReport toEntity(ShiftReportDto dto) {
//
//        if (dto == null) {
//            return null;
//        }
//
//        ShiftReport shiftReport = ShiftReport.builder()
//                .id(dto.getId())
//                .shiftStart(dto.getShiftStart())
//                .shiftEnd(dto.getShiftEnd())
//                .totalSales(dto.getTotalSales())
//                .totalRefunds(dto.getTotalRefunds())
//                .netSale(dto.getNetSale())
//                .totalOrders(dto.getTotalOrders())
//                .cashier(UserMapper.toEntity(dto.getCashier()))
//                .branch(BranchMapper.toEntity(dto.getBranch()))
//                .paymentSummaries(dto.getPaymentSummaries())
//                .build();
//
//        if (dto.getTopSellingProducts() != null) {
//            List products = dto.getTopSellingProducts()
//                    .stream()
//                    .map(p->ProductMapper.toEntity(p))
//                    .collect(Collectors.toList());
//
//            shiftReport.setProducts(products);
//        }
//
//        if (dto.getOrders() != null) {
//            List orders = dto.getOrders()
//                    .stream()
//                    .map(OrderMapper::toEntity)
//                    .collect(Collectors.toList());
//
//            shiftReport.setOrders(orders);
//        }
//
//        if (dto.getRefunds() != null) {
//            List refunds = dto.getRefunds()
//                    .stream()
//                    .map(RefundMapper::toEntity)
//                    .collect(Collectors.toList());
//
//            shiftReport.setRefunds(refunds);
//        }
//
//        return shiftReport;
//    }
}