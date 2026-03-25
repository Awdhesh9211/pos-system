package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.Refund;
import com.awdhx.pos.payload.dto.RefundDto;


public class RefundMapper {

    public static RefundDto toDto(Refund refund) {
        if (refund == null) {
            return null;
        }

        return RefundDto.builder()
                .id(refund.getId())
                .order(refund.getOrder() != null ? OrderMapper.toDTO(refund.getOrder()) : null)
                .orderId(refund.getOrder() != null ? refund.getOrder().getId() : null)
                .reason(refund.getReason())
                .amount(refund.getAmount())
                .shiftReportId(refund.getShiftReport() != null ? refund.getShiftReport().getId() : null)
                .cashier(refund.getCashier() != null ? UserMapper.toDTO(refund.getCashier()) : null)
                .branch(refund.getBranch() != null ? BranchMapper.toDto(refund.getBranch()) : null)
                .paymentType(refund.getPaymentType())
                .createdAt(refund.getCreatedAt())
                .build();
    }

    public static Refund toEntity(RefundDto refundDto) {
        if (refundDto == null) {
            return null;
        }

        return Refund.builder()
                .id(refundDto.getId())
                .reason(refundDto.getReason())
                .amount(refundDto.getAmount())
                .paymentType(refundDto.getPaymentType())
                .createdAt(refundDto.getCreatedAt())
                .build();
    }

}
