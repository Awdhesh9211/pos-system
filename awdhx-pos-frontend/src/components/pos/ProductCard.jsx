import { ShoppingCart, Package, Plus, Minus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/utils/formatCurrency';

const ProductCard = ({ product, stock, onAdd }) => {
  const isOutOfStock = stock !== undefined && stock <= 0;

  return (
    <div
      className={cn(
        'bg-card border border-border rounded-xl p-3 flex flex-col gap-2 cursor-pointer transition-all hover:shadow-md hover:border-primary/50 hover:-translate-y-0.5 group',
        isOutOfStock && 'opacity-60 cursor-not-allowed hover:translate-y-0'
      )}
      onClick={() => !isOutOfStock && onAdd(product)}
    >
      {/* Image / placeholder */}
      <div className="relative w-full aspect-square rounded-lg bg-muted overflow-hidden flex items-center justify-center">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <Package size={32} className="text-muted-foreground" />
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <Badge variant="destructive" className="text-xs">Out of Stock</Badge>
          </div>
        )}
        {!isOutOfStock && (
          <div className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <Plus size={14} className="text-primary-foreground" />
            </div>
          </div>
        )}
      </div>
      {/* Info */}
      <div className="flex-1">
        <p className="text-sm font-medium leading-tight line-clamp-2">{product.name}</p>
        {product.brand && (
          <p className="text-xs text-muted-foreground mt-0.5">{product.brand}</p>
        )}
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-primary">{formatCurrency(product.sellingPrice)}</p>
          {product.mrp && product.mrp > product.sellingPrice && (
            <p className="text-xs text-muted-foreground line-through">{formatCurrency(product.mrp)}</p>
          )}
        </div>
        {stock !== undefined && (
          <Badge variant={stock <= 5 ? 'warning' : 'secondary'} className="text-[10px]">
            {stock} left
          </Badge>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
