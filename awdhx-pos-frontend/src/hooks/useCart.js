import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  setPaymentType,
  selectCartItems,
  selectCartTotal,
  selectCartItemCount,
  selectPaymentType,
} from '@/features/cart/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const itemCount = useSelector(selectCartItemCount);
  const paymentType = useSelector(selectPaymentType);

  return {
    items,
    total,
    itemCount,
    paymentType,
    addToCart: (product) => dispatch(addToCart(product)),
    removeFromCart: (productId) => dispatch(removeFromCart(productId)),
    updateQuantity: (productId, quantity) => dispatch(updateQuantity({ productId, quantity })),
    clearCart: () => dispatch(clearCart()),
    setPaymentType: (type) => dispatch(setPaymentType(type)),
  };
};
