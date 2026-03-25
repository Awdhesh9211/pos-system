import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import {
  useGetCategoriesByStoreQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from '@/features/categories/categoryApi';
import { useGetStoreByAdminQuery } from '@/features/store/storeApi';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

const schema = z.object({
  name: z.string().min(2, 'Category name must be at least 2 characters'),
});

const CategoriesPage = () => {
  const { data: store } = useGetStoreByAdminQuery();
  const storeId = store?.id;
  const { data: categories = [], isLoading } = useGetCategoriesByStoreQuery(storeId, { skip: !storeId });
  const [createCategory, { isLoading: creating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const openCreate = () => { setEditItem(null); reset({ name: '' }); setModalOpen(true); };
  const openEdit = (c) => { setEditItem(c); reset({ name: c.name }); setModalOpen(true); };

  const onSubmit = async (data) => {
    try {
      if (editItem) {
        await updateCategory({ id: editItem.id, ...data, storeId }).unwrap();
        toast.success('Category updated successfully');
      } else {
        await createCategory({ ...data, storeId }).unwrap();
        toast.success('Category created successfully');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Error saving category');
    }
  };

  const handleDelete = async () => {
    try {
      if (deleteTarget) {
        await deleteCategory(deleteTarget.id).unwrap();
        toast.success('Category deleted successfully');
      }
    } catch { 
      toast.error('Failed to delete category'); 
    } finally { 
      setDeleteTarget(null); 
    }
  };

  const filtered = categories.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'name', label: 'Category Name', render: (r) => <div className="font-medium">{r.name}</div> },
    {
      key: 'actions', label: 'Actions',
      render: (row) => (
        <div className="flex gap-1 justify-end">
          <Button size="sm" variant="ghost" onClick={() => openEdit(row)}><Pencil size={14} /></Button>
          <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setDeleteTarget(row)}><Trash2 size={14} /></Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader title="Product Categories" description="Manage taxonomy for your catalog">
        <Button onClick={openCreate} className="bg-indigo-600 hover:bg-indigo-700">
          <Plus size={16} className="mr-2" /> Add Category
        </Button>
      </PageHeader>
      
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative w-full max-w-md">
          <Input 
            className="bg-slate-50 border-none focus-visible:ring-indigo-500" 
            placeholder="Search categories..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
          />
        </div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Total: {filtered.length}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filtered} isLoading={isLoading} emptyMessage="No categories found." />
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editItem ? 'Edit Category' : 'New Category'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase">Category Name</Label>
              <Input {...register('name')} className="focus-visible:ring-indigo-500" />
              {errors.name && <p className="text-[10px] text-destructive font-bold">{errors.name.message}</p>}
            </div>
            <DialogFooter className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={creating || updating} className="bg-indigo-600 hover:bg-indigo-700">
                {creating || updating ? 'Saving…' : 'Save Category'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}
        title="Delete Category?" description={`Are you sure you want to completely remove "${deleteTarget?.name}"?`} onConfirm={handleDelete} />
    </div>
  );
};

export default CategoriesPage;
