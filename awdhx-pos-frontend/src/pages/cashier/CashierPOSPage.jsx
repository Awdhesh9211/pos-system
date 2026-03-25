import { useState, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetProductsByStoreQuery } from '@/features/products/productApi';
import { useCreateOrderMutation } from '@/features/orders/orderApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Plus, Minus, Trash2, Search, CreditCard, Banknote } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';
import toast from 'react-hot-toast';

const CashierPOSPage = () => {
    const { user } = useAuth();
    const branchId = user?.branch?.id;
    const storeId = user?.store?.id;

    const { data: products = [], isLoading } = useGetProductsByStoreQuery(storeId, { skip: !storeId });
    const [createOrder, { isLoading: isSubmitting }] = useCreateOrderMutation();

    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [paymentMode, setPaymentMode] = useState('CASH'); // CASH or CARD

    const filteredProducts = useMemo(() => {
        if (!searchTerm) return products;
        return products.filter(p => 
            p.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
            p.sku?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [products, searchTerm]);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                return prev.map(item => 
                    item.product.id === product.id 
                    ? { ...item, quantity: item.quantity + 1 } 
                    : item
                );
            }
            return [...prev, { product, quantity: 1, price: product.sellingPrice }];
        });
    };

    const updateQuantity = (productId, delta) => {
        setCart(prev => prev.map(item => {
            if (item.product.id === productId) {
                const newQuantity = item.quantity + delta;
                return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
            }
            return item;
        }));
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.product.id !== productId));
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // Fixed 8% tax for demo
    const total = subtotal + tax;

    const handleCheckout = async () => {
        if (cart.length === 0) return toast.error("Cart is empty");
        
        try {
            const payload = {
                branchId,
                paymentType: paymentMode,
                totalAmount: total,
                items: cart.map(item => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            };

            await createOrder(payload).unwrap();
            toast.success("Order completed successfully!");
            setCart([]);
        } catch (err) {
            toast.error(err?.data?.message || "Failed to complete order.");
        }
    };

    return (
        <div className="h-[calc(100vh-100px)] flex gap-4">
            {/* Left Box: Product Catalog */}
            <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <Input 
                            placeholder="Scan barcode or search by name / SKU..." 
                            className="pl-10 h-12 text-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 focus-visible:ring-orange-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-full text-slate-500">Loading products...</div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {filteredProducts.map(product => (
                                <button
                                    key={product.id}
                                    onClick={() => addToCart(product)}
                                    className="flex flex-col text-left rounded-xl border border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-md transition-all overflow-hidden bg-white dark:bg-slate-950 group"
                                >
                                    <div className="aspect-square bg-slate-100 dark:bg-slate-900 w-full flex items-center justify-center relative">
                                        {product.image ? (
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                        ) : (
                                            <span className="text-4xl text-slate-300">📦</span>
                                        )}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                                    </div>
                                    <div className="p-3">
                                        <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 line-clamp-2">{product.name}</h3>
                                        <p className="text-xs text-slate-500 mt-1 mb-2 font-mono">{product.sku}</p>
                                        <p className="font-bold text-orange-600 dark:text-orange-500">{formatCurrency(product.sellingPrice)}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Right Box: Cart & Checkout */}
            <div className="w-[400px] flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden shrink-0">
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-orange-50 dark:bg-orange-950/20 flex items-center gap-2 text-orange-600 dark:text-orange-500">
                    <ShoppingCart size={20} />
                    <h2 className="font-bold text-lg">Current Order</h2>
                    <Badge variant="outline" className="ml-auto bg-white/50 border-orange-200">
                        {cart.length} items
                    </Badge>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-2">
                            <ShoppingCart size={48} className="text-slate-200 dark:text-slate-800" />
                            <p>No items in cart</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.product.id} className="flex gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-sm text-slate-800 dark:text-slate-200 truncate">{item.product.name}</p>
                                    <p className="text-xs text-slate-500 font-mono mt-0.5">{formatCurrency(item.price)}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2 shrink-0">
                                    <p className="font-bold text-sm">{formatCurrency(item.price * item.quantity)}</p>
                                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 rounded-lg p-1 border border-slate-200 dark:border-slate-800">
                                        <button onClick={() => updateQuantity(item.product.id, -1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-500">
                                            <Minus size={14} />
                                        </button>
                                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.product.id, 1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-500">
                                            <Plus size={14} />
                                        </button>
                                        <button onClick={() => removeFromCart(item.product.id)} className="p-1 hover:bg-red-100 hover:text-red-500 rounded text-slate-300 ml-1">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Checkout Section */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                    <div className="space-y-2 mb-4 text-sm">
                        <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">{formatCurrency(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                            <span>Tax (8%)</span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">{formatCurrency(tax)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg pt-2 border-t border-slate-200 dark:border-slate-800 mt-2">
                            <span>Total</span>
                            <span className="text-orange-600 dark:text-orange-500">{formatCurrency(total)}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <Button 
                            variant={paymentMode === 'CASH' ? 'default' : 'outline'}
                            onClick={() => setPaymentMode('CASH')}
                            className={paymentMode === 'CASH' ? 'bg-slate-800 hover:bg-slate-900 text-white' : ''}
                        >
                            <Banknote size={16} className="mr-2" /> Cash
                        </Button>
                        <Button 
                            variant={paymentMode === 'CARD' ? 'default' : 'outline'}
                            onClick={() => setPaymentMode('CARD')}
                            className={paymentMode === 'CARD' ? 'bg-slate-800 hover:bg-slate-900 text-white' : ''}
                        >
                            <CreditCard size={16} className="mr-2" /> Card
                        </Button>
                    </div>

                    <Button 
                        size="lg" 
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/20 font-bold h-14 text-lg"
                        onClick={handleCheckout}
                        disabled={cart.length === 0 || isSubmitting}
                    >
                        {isSubmitting ? "Processing..." : "Charge Order"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default CashierPOSPage;
