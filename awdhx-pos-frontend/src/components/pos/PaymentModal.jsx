import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/utils/formatCurrency';
import { PAYMENT_TYPES } from '@/constants/payment';
import { Banknote, Smartphone, CreditCard, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCreateOrderMutation } from '@/features/orders/orderApi';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';

const paymentIcons = {
  [PAYMENT_TYPES.CASH]: Banknote,
  [PAYMENT_TYPES.UPI]: Smartphone,
  [PAYMENT_TYPES.CARD]: CreditCard,
};

const PaymentModal = ({ open, onOpenChange, branchId }) => {
  const { user } = useAuth();
  const { items, total, paymentType, setPaymentType, clearCart } = useCart();
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    try {
      const orderPayload = {
        branchId,
        cashierId: user?.id,
        paymentType,
        totalAmount: total,
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
        })),
      };
      await createOrder(orderPayload).unwrap();
      toast.success('Order placed successfully! 🎉');
      clearCart();
      onOpenChange(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Failed to place order');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Checkout</DialogTitle>
        </DialogHeader>

        {/* Order Summary */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {items.map((i) => (
            <div key={i.product.id} className="flex justify-between text-sm">
              <span className="truncate flex-1 text-muted-foreground">
                {i.product.name} × {i.quantity}
              </span>
              <span className="font-medium shrink-0 ml-2">{formatCurrency(i.unitPrice * i.quantity)}</span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span className="text-primary">{formatCurrency(total)}</span>
        </div>

        {/* Payment Method */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Payment Method</Label>
          <RadioGroup value={paymentType} onValueChange={setPaymentType} className="grid grid-cols-3 gap-2">
            {Object.values(PAYMENT_TYPES).map((type) => {
              const Icon = paymentIcons[type];
              return (
                <label
                  key={type}
                  htmlFor={`pay-${type}`}
                  className={`flex flex-col items-center gap-1 p-3 rounded-lg border cursor-pointer transition-colors ${
                    paymentType === type
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <RadioGroupItem value={type} id={`pay-${type}`} className="sr-only" />
                  <Icon size={20} />
                  <span className="text-xs font-medium">{type}</span>
                </label>
              );
            })}
          </RadioGroup>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleCheckout} disabled={isLoading} className="gap-2">
            <CheckCircle2 size={16} />
            {isLoading ? 'Processing…' : 'Confirm Payment'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;
