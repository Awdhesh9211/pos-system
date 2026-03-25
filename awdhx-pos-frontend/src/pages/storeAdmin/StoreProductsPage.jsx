import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import {
  useGetProductsByStoreQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from '@/features/products/productApi';
import { useAuth } from '@/hooks/useAuth';
import { useGetStoreByAdminQuery } from '@/features/store/storeApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { formatCurrency } from '@/utils/formatCurrency';

const schema = z.object({
  name: z.string().min(1, 'Required'),
  sku: z.string().min(1, 'Required'),
  description: z.string().optional(),
  mrp: z.coerce.number().min(0),
  sellingPrice: z.coerce.number().min(0),
  brand: z.string().optional(),
  image: z.string().optional(),
});

const ProductsPage = () => {
  const { data: store } = useGetStoreByAdminQuery();
  const storeId = store?.id;
  const { data: products = [], isLoading } = useGetProductsByStoreQuery(storeId, { skip: !storeId });
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const openCreate = () => { setEditItem(null); reset({}); setModalOpen(true); };
  const openEdit = (p) => { setEditItem(p); reset({ ...p }); setModalOpen(true); };

  const onSubmit = async (data) => {
    try {
      if (editItem) {
        await updateProduct({ id: editItem.id, ...data, storeId }).unwrap();
        toast.success('Product updated');
      } else {
        await createProduct({ ...data, storeId }).unwrap();
        toast.success('Product created');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Error saving product');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteProduct(deleteTarget.id).unwrap();
      toast.success('Product deleted');
    } catch { toast.error('Failed to delete'); } finally { setDeleteTarget(null); }
  };

  const filtered = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.sku?.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'name', label: 'Product' },
    { key: 'sku', label: 'SKU' },
    { key: 'brand', label: 'Brand', render: (r) => r.brand ?? '-' },
    { key: 'mrp', label: 'MRP', render: (r) => formatCurrency(r.mrp) },
    { key: 'sellingPrice', label: 'Price', render: (r) => formatCurrency(r.sellingPrice) },
    {
      key: 'actions', label: 'Actions',
      render: (row) => (
        <div className="flex gap-1">
          <Button size="sm" variant="ghost" onClick={() => openEdit(row)}><Pencil size={13} /></Button>
          <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setDeleteTarget(row)}><Trash2 size={13} /></Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Products" description="Manage your store's product catalog">
        <Button onClick={openCreate}><Plus size={16} className="mr-1" /> Add Product</Button>
      </PageHeader>
      <Input className="max-w-xs" placeholder="Search by name or SKU…" value={search} onChange={(e) => setSearch(e.target.value)} />
      <DataTable columns={columns} data={filtered} isLoading={isLoading} emptyMessage="No products found." />

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editItem ? 'Edit Product' : 'Add Product'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 space-y-1"><Label>Name</Label><Input {...register('name')} />{errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}</div>
              <div className="space-y-1"><Label>SKU</Label><Input {...register('sku')} />{errors.sku && <p className="text-xs text-destructive">{errors.sku.message}</p>}</div>
              <div className="space-y-1"><Label>Brand</Label><Input {...register('brand')} /></div>
              <div className="space-y-1"><Label>MRP</Label><Input type="number" step="0.01" {...register('mrp')} /></div>
              <div className="space-y-1"><Label>Selling Price</Label><Input type="number" step="0.01" {...register('sellingPrice')} /></div>
              <div className="col-span-2 space-y-1"><Label>Description</Label><Input {...register('description')} /></div>
              <div className="col-span-2 space-y-1"><Label>Image URL</Label><Input {...register('image')} placeholder="https://…" /></div>
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={creating || updating}>{creating || updating ? 'Saving…' : 'Save'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}
        title="Delete Product?" description={`Delete "${deleteTarget?.name}"?`} onConfirm={handleDelete} />
    </div>
  );
};

export default ProductsPage;
