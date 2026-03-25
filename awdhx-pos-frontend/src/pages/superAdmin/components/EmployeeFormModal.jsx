import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Users, Store, KeyRound, GitBranch } from 'lucide-react';

import { USER_ROLES } from '@/constants/roles';
import { useCreateStoreEmployeeMutation, useCreateBranchEmployeeMutation, useUpdateEmployeeMutation } from '@/features/users/userApi';
import { useGetBranchesByStoreQuery } from '@/features/branches/branchApi';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const employeeSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  password: z.string().optional(),
  role: z.string().min(1, 'Role is required'),
  storeId: z.string().min(1, 'Store selection is required'),
  branchId: z.string().optional(),
});

const EmployeeFormModal = ({ open, onOpenChange, editEmployee, viewStoreId, stores = [] }) => {
  const [createStoreEmployee, { isLoading: creatingStoreEmp }] = useCreateStoreEmployeeMutation();
  const [createBranchEmployee, { isLoading: creatingBranchEmp }] = useCreateBranchEmployeeMutation();
  const [updateEmployee, { isLoading: updating }] = useUpdateEmployeeMutation();

  const { register, handleSubmit, reset, control, watch, formState: { errors } } = useForm({
    resolver: zodResolver(employeeSchema),
    defaultValues: { role: USER_ROLES.STORE_MANAGER, storeId: '', branchId: '', phone: '' }
  });

  const selectedRole = watch('role');
  const selectedFormStoreId = watch('storeId');
  
  const { data: branches = [] } = useGetBranchesByStoreQuery(selectedFormStoreId, {
    skip: !selectedFormStoreId || (selectedRole === USER_ROLES.STORE_MANAGER)
  });

  useEffect(() => {
    if (open) {
      if (editEmployee) {
        reset({
          fullName: editEmployee.fullName,
          email: editEmployee.email,
          phone: editEmployee.phone || '',
          role: editEmployee.role, 
          password: '',
          storeId: viewStoreId,
          branchId: editEmployee.branch?.id?.toString() || '', 
        });
      } else {
        reset({ 
          fullName: '', email: '', phone: '', password: '', 
          role: USER_ROLES.STORE_MANAGER, storeId: viewStoreId || '', branchId: '' 
        });
      }
    }
  }, [open, editEmployee, viewStoreId, reset]);

  const onSubmit = async (data) => {
    try {
      if (editEmployee) {
        const payload = { 
          fullName: data.fullName, 
          email: data.email, 
          phone: data.phone, 
          role: data.role 
        };
        if (data.password) payload.password = data.password;
        
        await updateEmployee({ id: editEmployee.id, ...payload }).unwrap();
        toast.success('Employee updated successfully');
      } else {
        if (!data.password || data.password.length < 6) {
          return toast.error('Password (min 6 chars) is required for new employees');
        }

        const payload = {
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          password: data.password,
          role: data.role
        };

        if (data.role === USER_ROLES.BRANCH_MANAGER || data.role === USER_ROLES.CASHIER) {
          if (!data.branchId) return toast.error('Branch is required for this role');
          await createBranchEmployee({ branchId: data.branchId, ...payload }).unwrap();
        } else {
          await createStoreEmployee({ storeId: data.storeId, ...payload }).unwrap();
        }
        
        toast.success('New employee successfully registered');
      }
      onOpenChange(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Action failed');
    }
  };

  const isLoading = creatingStoreEmp || creatingBranchEmp || updating;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-none shadow-2xl">
        <div className="bg-slate-950 px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <DialogTitle className="text-white flex items-center gap-3 tracking-tight">
            <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center">
              <Users size={18} className="text-white" />
            </div>
            {editEmployee ? 'Update Employee' : 'New Employee Registration'}
          </DialogTitle>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5 bg-background">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-2">
                <Label className="text-[11px] font-black uppercase text-slate-400">Full Name</Label>
                <Input {...register('fullName')} className="focus-visible:ring-indigo-500" />
                {errors.fullName && <p className="text-[10px] text-red-500 font-bold">{errors.fullName.message}</p>}
              </div>
              <div className="space-y-1.5 col-span-1">
                <Label className="text-[11px] font-black uppercase text-slate-400">Email Address</Label>
                <Input type="email" {...register('email')} />
                {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email.message}</p>}
              </div>
              <div className="space-y-1.5 col-span-1">
                <Label className="text-[11px] font-black uppercase text-slate-400">Phone Number</Label>
                <Input type="tel" {...register('phone')} placeholder="+1 234 567 890" />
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

            <div className="grid grid-cols-1 gap-4 pt-2 border-t border-border">
              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400">System Role</Label>
                <Controller
                  control={control}
                  name="role"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value={USER_ROLES.STORE_MANAGER}>Store Manager</SelectItem>
                        <SelectItem value={USER_ROLES.BRANCH_MANAGER}>Branch Manager</SelectItem>
                        <SelectItem value={USER_ROLES.CASHIER}>Cashier</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400 flex items-center gap-1"><Store size={12}/> Parent Store</Label>
                <Controller
                  control={control}
                  name="storeId"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value || ''} disabled={!!editEmployee}>
                      <SelectTrigger className={editEmployee ? "opacity-50" : ""}><SelectValue placeholder="Select a store" /></SelectTrigger>
                      <SelectContent>
                        {stores.map(store => (
                          <SelectItem key={store.id} value={store.id.toString()}>
                            {store.brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.storeId && <p className="text-[10px] text-red-500 font-bold">{errors.storeId.message}</p>}
              </div>

              {(selectedRole === USER_ROLES.BRANCH_MANAGER || selectedRole === USER_ROLES.CASHIER) && (
                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                  <Label className="text-[11px] font-black uppercase text-indigo-500 flex items-center gap-1"><GitBranch size={12}/> Target Branch</Label>
                  <Controller
                    control={control}
                    name="branchId"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value || ''}>
                        <SelectTrigger><SelectValue placeholder="Select specific branch" /></SelectTrigger>
                        <SelectContent>
                          {branches.map(branch => (
                            <SelectItem key={branch.id} value={branch.id.toString()}>
                              {branch.name || branch.branchName || `Branch #${branch.id}`}
                            </SelectItem>
                          ))}
                          {branches.length === 0 && <SelectItem value="disabled" disabled>No branches found for this store</SelectItem>}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              )}
            </div>
          </div>

          <DialogFooter className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Discard</Button>
            <Button type="submit" disabled={isLoading} className="bg-indigo-600 hover:bg-indigo-700">
              {isLoading ? 'Saving...' : 'Save Employee'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EmployeeFormModal;
