import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, GitBranch, MapPin, Clock, Phone, Mail } from 'lucide-react';

import { useAuth } from '@/hooks/useAuth';
import {
  useGetBranchesByStoreQuery,
  useCreateBranchMutation,
  useUpdateBranchMutation,
  useDeleteBranchMutation,
} from '@/features/branches/branchApi';

import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogTitle, DialogFooter } from '@/components/ui/dialog';

// Zod Schema matching BranchDto
const branchSchema = z.object({
  name: z.string().min(2, 'Branch name is required'),
  email: z.string().email('Invalid email').or(z.literal('')),
  phone: z.string().min(10, 'Valid phone is required'),
  address: z.string().min(5, 'Address is required'),
  openTime: z.string().min(4, 'Required'),
  closeTime: z.string().min(4, 'Required'),
});

const BranchManagement = () => {
  const { user } = useAuth();
  const storeId = user?.storeId || user?.store?.id; // Extract locked storeId

  // API Hooks
  const { data: branches =[], isLoading } = useGetBranchesByStoreQuery(storeId, { skip: !storeId });
  const[createBranch, { isLoading: creating }] = useCreateBranchMutation();
  const [updateBranch, { isLoading: updating }] = useUpdateBranchMutation();
  const [deleteBranch] = useDeleteBranchMutation();

  const[modalOpen, setModalOpen] = useState(false);
  const [editBranch, setEditBranch] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(branchSchema),
    defaultValues: { openTime: '09:00', closeTime: '22:00' }
  });

  const openCreate = () => {
    setEditBranch(null);
    reset({ name: '', email: '', phone: '', address: '', openTime: '09:00', closeTime: '22:00' });
    setModalOpen(true);
  };

  const openEdit = (branch) => {
    setEditBranch(branch);
    reset({
      name: branch.name,
      email: branch.email || '',
      phone: branch.phone || '',
      address: branch.address || '',
      openTime: branch.openTime ? branch.openTime.slice(0, 5) : '09:00',
      closeTime: branch.closeTime ? branch.closeTime.slice(0, 5) : '22:00',
    });
    setModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      // Matching BranchDto exactly
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
        openTime: data.openTime + ":00", // Backend LocalTime expects HH:mm:ss
        closeTime: data.closeTime + ":00",
        workingDays:["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"],
        storeId: storeId,
        store: {
          id: storeId
        }
      };
      console.log('Submitting branch data:', payload);

      if (editBranch) {
        await updateBranch({ id: editBranch.id, ...payload }).unwrap();
        toast.success('Branch updated successfully');
      } else {
        await createBranch(payload).unwrap();
        toast.success('New branch opened!');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Failed to save branch');
    }
  };

  const handleDelete = async () => {
    try {
      if (deleteTarget) {
        await deleteBranch(deleteTarget.id).unwrap();
        toast.success('Branch closed/deleted successfully');
      }
    } catch {
      toast.error('Failed to delete branch');
    } finally {
      setDeleteTarget(null);
    }
  };

  const columns =[
    { 
      key: 'name', 
      label: 'Branch Details', 
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center border border-emerald-100 dark:border-emerald-800">
            <GitBranch size={20} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-slate-100">{r.name || `Branch #${r.id}`}</p>
            <span className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5"><MapPin size={10}/> {r.address}</span>
          </div>
        </div>
      ) 
    },
    { 
      key: 'contact', 
      label: 'Contact Info', 
      render: (r) => (
        <div className="flex flex-col text-[11px] text-slate-500 space-y-1">
          <span className="flex items-center gap-1.5"><Phone size={10}/> {r.phone || 'N/A'}</span>
          <span className="flex items-center gap-1.5"><Mail size={10}/> {r.email || 'N/A'}</span>
        </div>
      ) 
    },
    {
      key: 'timings',
      label: 'Operating Hours',
      render: (r) => (
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300 w-fit px-2 py-1 rounded-md">
          <Clock size={12}/> {r.openTime?.slice(0,5)} - {r.closeTime?.slice(0,5)}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Manage',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-emerald-600" onClick={() => openEdit(row)}>
            <Pencil size={15} />
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-300 hover:text-red-500" onClick={() => setDeleteTarget(row)}>
            <Trash2 size={15} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-2">
      <PageHeader title="Branch Control" description="Manage physical store locations and operations.">
        <Button onClick={openCreate} className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
          <Plus size={18} className="mr-2" /> Open New Branch
        </Button>
      </PageHeader>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={branches} isLoading={isLoading} emptyMessage="No branches found. Open your first branch!" />
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-slate-950 px-6 py-5 flex items-center justify-between border-b border-slate-800">
            <DialogTitle className="text-white flex items-center gap-3 tracking-tight">
              <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
                <GitBranch size={18} className="text-white" />
              </div>
              {editBranch ? 'Update Branch Info' : 'Register New Branch'}
            </DialogTitle>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5 bg-background">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400">Branch Name</Label>
                <Input {...register('name')} placeholder="e.g. Downtown Hub" className="focus-visible:ring-emerald-500" />
                {errors.name && <p className="text-[10px] text-red-500 font-bold">{errors.name.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400">Physical Address</Label>
                <Input {...register('address')} placeholder="123 Market St." />
                {errors.address && <p className="text-[10px] text-red-500 font-bold">{errors.address.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Contact Email</Label>
                  <Input type="email" {...register('email')} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Contact Phone</Label>
                  <Input type="tel" {...register('phone')} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Opening Time</Label>
                  <Input type="time" {...register('openTime')} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Closing Time</Label>
                  <Input type="time" {...register('closeTime')} />
                </div>
              </div>
            </div>

            <DialogFooter className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Discard</Button>
              <Button type="submit" disabled={creating || updating} className="bg-emerald-600 hover:bg-emerald-700">
                {creating || updating ? 'Saving...' : 'Save Branch'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
        title="Close Branch"
        description={`Are you sure you want to permanently close ${deleteTarget?.name}? All associated inventory and branch-specific data will be affected.`}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default BranchManagement;

// import { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import toast from 'react-hot-toast';
// import { Plus, Pencil, Trash2 } from 'lucide-react';
// import {
//   useGetBranchesByStoreQuery,
//   useCreateBranchMutation,
//   useUpdateBranchMutation,
//   useDeleteBranchMutation,
// } from '@/features/branches/branchApi';
// import { useGetStoreByAdminQuery } from '@/features/store/storeApi';
// import PageHeader from '@/components/common/PageHeader';
// import DataTable from '@/components/common/DataTable';
// import ConfirmDialog from '@/components/common/ConfirmDialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

// const schema = z.object({
//   name: z.string().min(1, 'Required'),
//   address: z.string().optional(),
//   phone: z.string().optional(),
//   email: z.string().email('Invalid email').optional().or(z.literal('')),
// });

// const BranchesPage = () => {
//   const { data: store } = useGetStoreByAdminQuery();
//   const storeId = store?.id;
//   const { data: branches = [], isLoading } = useGetBranchesByStoreQuery(storeId, { skip: !storeId });
//   const [createBranch, { isLoading: creating }] = useCreateBranchMutation();
//   const [updateBranch, { isLoading: updating }] = useUpdateBranchMutation();
//   const [deleteBranch] = useDeleteBranchMutation();

//   const [modalOpen, setModalOpen] = useState(false);
//   const [editItem, setEditItem] = useState(null);
//   const [deleteTarget, setDeleteTarget] = useState(null);

//   const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

//   const openCreate = () => { setEditItem(null); reset({}); setModalOpen(true); };
//   const openEdit = (b) => { setEditItem(b); reset(b); setModalOpen(true); };

//   const onSubmit = async (data) => {
//     try {
//       if (editItem) {
//         await updateBranch({ id: editItem.id, ...data, storeId }).unwrap();
//         toast.success('Branch updated');
//       } else {
//         await createBranch({ ...data, storeId }).unwrap();
//         toast.success('Branch created');
//       }
//       setModalOpen(false);
//     } catch (err) {
//       toast.error(err?.data?.message ?? 'Error saving branch');
//     }
//   };

//   const handleDelete = async () => {
//     try {
//       await deleteBranch(deleteTarget.id).unwrap();
//       toast.success('Branch deleted');
//     } catch { toast.error('Failed to delete'); } finally { setDeleteTarget(null); }
//   };

//   const columns = [
//     { key: 'name', label: 'Branch Name' },
//     { key: 'address', label: 'Address', render: (r) => r.address ?? '-' },
//     { key: 'phone', label: 'Phone', render: (r) => r.phone ?? '-' },
//     { key: 'email', label: 'Email', render: (r) => r.email ?? '-' },
//     {
//       key: 'actions', label: 'Actions',
//       render: (row) => (
//         <div className="flex gap-1">
//           <Button size="sm" variant="ghost" onClick={() => openEdit(row)}><Pencil size={13} /></Button>
//           <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setDeleteTarget(row)}><Trash2 size={13} /></Button>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="space-y-6">
//       <PageHeader title="Branches" description="Manage branches for your store">
//         <Button onClick={openCreate}><Plus size={16} className="mr-1" /> Add Branch</Button>
//       </PageHeader>
//       <DataTable columns={columns} data={branches} isLoading={isLoading} emptyMessage="No branches found." />

//       <Dialog open={modalOpen} onOpenChange={setModalOpen}>
//         <DialogContent className="max-w-sm">
//           <DialogHeader><DialogTitle>{editItem ? 'Edit Branch' : 'Add Branch'}</DialogTitle></DialogHeader>
//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
//             <div className="space-y-1"><Label>Name</Label><Input {...register('name')} />{errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}</div>
//             <div className="space-y-1"><Label>Address</Label><Input {...register('address')} /></div>
//             <div className="space-y-1"><Label>Phone</Label><Input {...register('phone')} /></div>
//             <div className="space-y-1"><Label>Email</Label><Input {...register('email')} /></div>
//             <DialogFooter className="pt-2">
//               <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
//               <Button type="submit" disabled={creating || updating}>{creating || updating ? 'Saving…' : 'Save'}</Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>

//       <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}
//         title="Delete Branch?" description={`Delete "${deleteTarget?.name}"?`} onConfirm={handleDelete} />
//     </div>
//   );
// };

// export default BranchesPage;
