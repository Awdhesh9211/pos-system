package com.awdhx.pos.mapper;

import com.awdhx.pos.modal.OrderItem;
import com.awdhx.pos.payload.dto.OrderItemDto;

public class OrderItemMapper {

    public static OrderItemDto toDTO(OrderItem orderItem){
        if(orderItem==null) return null;
        return OrderItemDto.builder()
                .id(orderItem.getId())
                .productId(orderItem.getProduct().getId())
                .quantity(orderItem.getQuantity())
                .product(ProductMapper.toDto(orderItem.getProduct()))
                .price(orderItem.getPrice())
                .build();
    }
}
