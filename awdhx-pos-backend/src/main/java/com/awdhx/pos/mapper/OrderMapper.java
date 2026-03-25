package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.Order;
import com.awdhx.pos.modal.User;
import com.awdhx.pos.payload.dto.OrderDto;

import java.util.stream.Collectors;

public class OrderMapper {

    public static OrderDto toDTO(Order order) {
        if (order == null) {
            return null;
        }

        return OrderDto.builder()
                .id(order.getId())
                .totalAmount(order.getTotalAmount())
                .branchId(order.getBranch().getId())
                .cashier(UserMapper.toDTO(order.getCashier()))
                .customer(order.getCustomer())
                .paymentType(order.getPaymentType())
                .createdAt(order.getCreatedAt())
                .items(order.getItem().stream().map(OrderItemMapper::toDTO).collect(Collectors.toList()))
                .build();
    }

//    public static Order toEntity() {
//        if (dto == null) {
//            return null;
//        }
//        return Product.builder()
//                .id(dto.getId())
//                .name(dto.getName())
//                .sku(dto.getSku())
//                .description(dto.getDescription())
//                .mrp(dto.getMrp())
//                .sellingPrice(dto.getSellingPrice())
//                .brand(dto.getBrand())
//                .image(dto.getImage())
//                .store(store)
//                .category(category)
//                .createdAt(dto.getCreatedAt())
//                .updatedAt(dto.getUpdatedAt())
//                .build();
//    }
}
