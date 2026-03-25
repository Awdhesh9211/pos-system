import { Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/utils/formatCurrency';
import { useCart } from '@/hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, unitPrice } = item;

  return (
    <div className="flex items-center gap-3 py-3 border-b border-border last:border-0">
      {/* Product info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{product.name}</p>
        <p className="text-xs text-muted-foreground">{formatCurrency(unitPrice)}</p>
      </div>
      {/* Quantity controls */}
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          className="h-7 w-7"
          onClick={() => quantity > 1 ? updateQuantity(product.id, quantity - 1) : removeFromCart(product.id)}
        >
          <Minus size={12} />
        </Button>
        <span className="text-sm font-medium w-6 text-center">{quantity}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-7 w-7"
          onClick={() => updateQuantity(product.id, quantity + 1)}
        >
          <Plus size={12} />
        </Button>
      </div>
      {/* Subtotal */}
      <div className="w-20 text-right">
        <p className="text-sm font-semibold">{formatCurrency(unitPrice * quantity)}</p>
      </div>
      {/* Remove */}
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-destructive"
        onClick={() => removeFromCart(product.id)}
      >
        <Trash2 size={13} />
      </Button>
    </div>
  );
};

export default CartItem;
