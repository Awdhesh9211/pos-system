import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Users, Mail, Phone, KeyRound, GitBranch } from 'lucide-react';

import { USER_ROLES } from '@/constants/roles';
import { useAuth } from '@/hooks/useAuth';
import {
  useGetStoreEmployeesQuery,
  useCreateBranchEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
} from '@/features/users/userApi';
import { useGetBranchesByStoreQuery } from '@/features/branches/branchApi';

import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const employeeSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  password: z.string().optional(),
  role: z.string().min(1, 'Role is required'),
  branchId: z.string().min(1, 'Target branch is required'),
});

const StoreEmployeeManagement = () => {
  const { user } = useAuth();
  const storeId = user?.storeId || user?.store?.id;

  // Fetch only this store's branches and employees
  const { data: branches =[] } = useGetBranchesByStoreQuery(storeId, { skip: !storeId });
  const { data: employees =[], isLoading } = useGetStoreEmployeesQuery(storeId, { skip: !storeId });
  
  const [createBranchEmployee, { isLoading: creating }] = useCreateBranchEmployeeMutation();
  const[updateEmployee, { isLoading: updating }] = useUpdateEmployeeMutation();
  const [deleteEmployee] = useDeleteEmployeeMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const[editEmployee, setEditEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
    resolver: zodResolver(employeeSchema),
    defaultValues: { role: USER_ROLES.BRANCH_MANAGER, branchId: '', phone: '' }
  });

  const openCreate = () => {
    setEditEmployee(null);
    reset({ fullName: '', email: '', phone: '', password: '', role: USER_ROLES.BRANCH_MANAGER, branchId: '' });
    setModalOpen(true);
  };

  const openEdit = (emp) => {
    setEditEmployee(emp);
    reset({
      fullName: emp.fullName,
      email: emp.email,
      phone: emp.phone || '',
      role: emp.role,
      password: '',
      branchId: emp.branch?.id?.toString() || '',
    });
    setModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      const payload = { fullName: data.fullName, email: data.email, phone: data.phone, role: data.role };
      
      if (editEmployee) {
        if (data.password) payload.password = data.password;
        await updateEmployee({ id: editEmployee.id, ...payload }).unwrap();
        toast.success('Staff profile updated');
      } else {
        if (!data.password || data.password.length < 6) return toast.error('Password (min 6 chars) required');
        payload.password = data.password;
        
        // Store Manager exclusively creates Branch-level employees
        await createBranchEmployee({ branchId: data.branchId, ...payload }).unwrap();
        toast.success('New staff member hired!');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Action failed');
    }
  };

  const handleDelete = async () => {
    if (deleteTarget) {
      try {
        await deleteEmployee(deleteTarget.id).unwrap();
        toast.success('Staff access revoked');
      } catch {
        toast.error('Failed to remove staff');
      } finally {
        setDeleteTarget(null);
      }
    }
  };

  const columns =[
    { 
      key: 'fullName', 
      label: 'Staff Member', 
      render: (r) => (
        <div className="flex items-center gap-3 py-1">
          <div className="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center font-bold text-emerald-600 border border-emerald-100 dark:border-emerald-800">
            {r.fullName?.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{r.fullName}</p>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
              <span className="flex items-center gap-1"><Mail size={10}/> {r.email}</span>
              {r.phone && <span className="flex items-center gap-1"><Phone size={10}/> {r.phone}</span>}
            </div>
          </div>
        </div>
      ) 
    },
    {
      key: 'role',
      label: 'Position',
      render: (r) => (
        <Badge variant="outline" className={`uppercase text-[10px] tracking-wider font-bold ${
          r.role === USER_ROLES.BRANCH_MANAGER 
            ? 'bg-blue-50 text-blue-700 border-blue-200' 
            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
        }`}>
          {r.role?.replace('ROLE_BRANCH_', '')}
        </Badge>
      )
    },
    {
      key: 'assignment',
      label: 'Duty Station',
      render: (r) => (
        r.branch ? (
          <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200 text-[10px]">
            <GitBranch size={10} className="mr-1"/> {r.branch.name || `Branch #${r.branch.id}`}
          </Badge>
        ) : (
          <span className="text-[10px] text-slate-400 italic">Unassigned</span>
        )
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
      <PageHeader title="Staff & Personnel" description="Hire and manage Branch Managers and Cashiers across your locations.">
        <Button onClick={openCreate} className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
          <Plus size={18} className="mr-2" /> Add Staff Member
        </Button>
      </PageHeader>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={employees.filter(e => e.role !== USER_ROLES.STORE_MANAGER)} isLoading={isLoading} emptyMessage="No staff hired yet." />
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-slate-950 px-6 py-5 flex items-center justify-between border-b border-slate-800">
            <DialogTitle className="text-white flex items-center gap-3 tracking-tight">
              <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
                <Users size={18} className="text-white" />
              </div>
              {editEmployee ? 'Update Staff Profile' : 'Onboard New Staff'}
            </DialogTitle>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5 bg-background">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400">Full Name</Label>
                <Input {...register('fullName')} className="focus-visible:ring-emerald-500" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Email Address</Label>
                  <Input type="email" {...register('email')} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Phone</Label>
                  <Input type="tel" {...register('phone')} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400">
                  Password {editEmployee && <span className="text-slate-300 normal-case font-normal">(Leave blank to keep current)</span>}
                </Label>
                <div className="relative">
                  <KeyRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input type="password" {...register('password')} className="pl-9" placeholder="••••••••" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-slate-400">Position / Role</Label>
                  <Controller
                    control={control}
                    name="role"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value={USER_ROLES.BRANCH_MANAGER}>Branch Manager</SelectItem>
                          <SelectItem value={USER_ROLES.CASHIER}>Cashier</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[11px] font-black uppercase text-emerald-500 flex items-center gap-1"><GitBranch size={12}/> Target Branch</Label>
                  <Controller
                    control={control}
                    name="branchId"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value || ''} disabled={!!editEmployee}>
                        <SelectTrigger><SelectValue placeholder="Select specific branch" /></SelectTrigger>
                        <SelectContent>
                          {branches.map(branch => (
                            <SelectItem key={branch.id} value={branch.id.toString()}>
                              {branch.name || `Branch #${branch.id}`}
                            </SelectItem>
                          ))}
                          {branches.length === 0 && <SelectItem value="disabled" disabled>Please create a branch first</SelectItem>}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.branchId && <p className="text-[10px] text-red-500 font-bold">{errors.branchId.message}</p>}
                </div>
              </div>
            </div>

            <DialogFooter className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Discard</Button>
              <Button type="submit" disabled={creating || updating} className="bg-emerald-600 hover:bg-emerald-700">
                {creating || updating ? 'Saving...' : 'Hire Staff'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
        title="Revoke Access"
        description={`Remove ${deleteTarget?.fullName}? They will lose access to the POS and Manager portal.`}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default StoreEmployeeManagement;