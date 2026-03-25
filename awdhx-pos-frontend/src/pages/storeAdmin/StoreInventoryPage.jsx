import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  useGetAllInventoryByBranchQuery,
  useUpdateInventoryMutation,
} from '@/features/inventory/inventoryApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { formatDate } from '@/utils/formatDate';
import toast from 'react-hot-toast';
import { Pencil } from 'lucide-react';

const InventoryPage = () => {
  const { user } = useAuth();
  const branchId = user?.branchId;
  const { data: inventory = [], isLoading } = useGetAllInventoryByBranchQuery(branchId, { skip: !branchId });
  const [updateInventory, { isLoading: updating }] = useUpdateInventoryMutation();

  const [editItem, setEditItem] = useState(null);
  const [quantity, setQuantity] = useState('');

  const openEdit = (item) => { setEditItem(item); setQuantity(item.quantity); };

  const handleUpdate = async () => {
    try {
      await updateInventory({ id: editItem.id, quantity: Number(quantity), productId: editItem.productId, branchId: editItem.branchId }).unwrap();
      toast.success('Inventory updated');
      setEditItem(null);
    } catch { toast.error('Failed to update inventory'); }
  };

  const columns = [
    { key: 'product', label: 'Product', render: (r) => r.product?.name ?? '-' },
    { key: 'sku', label: 'SKU', render: (r) => r.product?.sku ?? '-' },
    {
      key: 'quantity', label: 'Stock',
      render: (r) => (
        <Badge variant={r.quantity <= 0 ? 'destructive' : r.quantity <= 5 ? 'warning' : 'secondary'}>
          {r.quantity}
        </Badge>
      ),
    },
    { key: 'lastUpdate', label: 'Last Updated', render: (r) => formatDate(r.lastUpdate) },
    {
      key: 'actions', label: 'Actions',
      render: (row) => (
        <Button size="sm" variant="ghost" onClick={() => openEdit(row)}><Pencil size={13} /></Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Inventory" description="Monitor and update product stock levels" />
      <DataTable columns={columns} data={inventory} isLoading={isLoading} emptyMessage="No inventory records." />

      <Dialog open={!!editItem} onOpenChange={() => setEditItem(null)}>
        <DialogContent className="max-w-xs">
          <DialogHeader><DialogTitle>Update Stock</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">{editItem?.product?.name}</p>
          <div className="space-y-1">
            <Label>Quantity</Label>
            <Input type="number" min="0" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditItem(null)}>Cancel</Button>
            <Button onClick={handleUpdate} disabled={updating}>{updating ? 'Saving…' : 'Update'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InventoryPage;
