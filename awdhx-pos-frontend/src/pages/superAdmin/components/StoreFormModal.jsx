import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Globe } from 'lucide-react';

import {
  useCreateStoreMutation,
  useUpdateStoreMutation,
} from '@/features/store/storeApi';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, DialogContent, DialogTitle, DialogFooter 
} from '@/components/ui/dialog';
import { 
  Select, SelectContent, SelectItem, 
  SelectTrigger, SelectValue 
} from '@/components/ui/select';

const storeSchema = z.object({
  brand: z.string().min(2, 'Brand name is required'),
  storeType: z.string().min(2, 'Store type is required'),
  description: z.string().optional(),
  email: z.string().email('Invalid email').or(z.literal('')),
  phone: z.string().min(10, 'Valid phone is required'),
  address: z.string().optional(),
  status: z.string().default('ACTIVE'),
});

const StoreFormModal = ({ open, onOpenChange, editStore }) => {
  const [createStore, { isLoading: creating }] = useCreateStoreMutation();
  const [updateStore, { isLoading: updating }] = useUpdateStoreMutation();

  const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
    resolver: zodResolver(storeSchema),
    defaultValues: { status: 'ACTIVE' }
  });

  useEffect(() => {
    if (open) {
      if (editStore) {
        reset({
          brand: editStore.brand,
          storeType: editStore.storeType,
          description: editStore.description,
          status: editStore.status || 'ACTIVE',
          email: editStore.contact?.email || '',
          phone: editStore.contact?.phone || '',
          address: editStore.contact?.address || ''
        });
      } else {
        reset({ brand: '', storeType: '', email: '', phone: '', address: '', status: 'ACTIVE' });
      }
    }
  }, [open, editStore, reset]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        brand: data.brand,
        storeType: data.storeType,
        description: data.description,
        status: data.status,
        contact: { email: data.email, phone: data.phone, address: data.address }
      };

      if (editStore) {
        await updateStore({ id: editStore.id, ...payload }).unwrap();
        toast.success('Store updated successfully');
      } else {
        await createStore(payload).unwrap();
        toast.success('New store registered');
      }
      onOpenChange(false);
    } catch (err) {
      toast.error(err?.data?.message ?? 'Action failed');
    }
  };

  const isLoading = creating || updating;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-none shadow-2xl">
        <div className="bg-slate-950 px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <DialogTitle className="text-white flex items-center gap-3 tracking-tight">
            <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center">
              <Globe size={18} className="text-white" />
            </div>
            {editStore ? 'Update Entity' : 'Store Registration'}
          </DialogTitle>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5 bg-background">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-2">
                <Label className="text-[11px] font-black uppercase text-slate-400 tracking-tighter">Brand / Legal Name</Label>
                <Input {...register('brand')} className="focus-visible:ring-indigo-500" />
                {errors.brand && <p className="text-[10px] text-red-500 font-bold">{errors.brand.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400 tracking-tighter">Category</Label>
                <Input placeholder="Retail / Food" {...register('storeType')} />
                {errors.storeType && <p className="text-[10px] text-red-500 font-bold">{errors.storeType.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-black uppercase text-slate-400 tracking-tighter">Initial Status</Label>
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                        <SelectItem value="PENDING">PENDING</SelectItem>
                        <SelectItem value="BLOCKED">BLOCKED</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <Label className="text-[11px] font-black uppercase text-indigo-500 mb-3 block">Point of Contact</Label>
              <div className="space-y-3">
                <Input {...register('email')} placeholder="Corporate Email" />
                {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email.message}</p>}
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <Input {...register('phone')} placeholder="Phone Number" />
                    {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone.message}</p>}
                  </div>
                  <Input {...register('address')} placeholder="Headquarters City" />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="font-bold">Discard</Button>
            <Button type="submit" disabled={isLoading} className="bg-indigo-600 hover:bg-indigo-700 font-bold px-8">
              {isLoading ? 'Saving...' : 'Save Registry'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default StoreFormModal;
