import { useState } from 'react';
import toast from 'react-hot-toast';
import { 
  Plus, Pencil, Trash2, Store, Mail, Phone, 
  ShieldAlert, CheckCircle2, Search 
} from 'lucide-react';

import {
  useGetAllStoresQuery,
  useDeleteStoreMutation,
  useModerateStoreMutation,
} from '@/features/store/storeApi';

import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import StoreFormModal from './components/StoreFormModal';

const AdminStoreManagement = () => {
  // API Hooks
  const { data: stores = [], isLoading } = useGetAllStoresQuery();
  const [deleteStore] = useDeleteStoreMutation();
  const [moderateStore] = useModerateStoreMutation();

  // Local State
  const [modalOpen, setModalOpen] = useState(false);
  const [editStore, setEditStore] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Handlers
  const openCreate = () => {
    setEditStore(null);
    setModalOpen(true);
  };

  const openEdit = (store) => {
    setEditStore(store);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      if (deleteTarget) {
        await deleteStore(deleteTarget.id).unwrap();
        toast.success('Store removed from system');
      }
    } catch {
      toast.error('Failed to delete store');
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleModerate = async (store) => {
    const newStatus = store.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE';
    try {
      await moderateStore({ id: store.id, status: newStatus }).unwrap();
      toast.success(`Store is now ${newStatus}`);
    } catch {
      toast.error('Status update failed');
    }
  };

  // Filter logic
  const filteredStores = stores.filter(s => 
    s.brand?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { 
      key: 'brand', 
      label: 'Store Brand', 
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center border border-indigo-100 dark:border-indigo-800">
            <Store size={20} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-slate-100">{r.brand}</p>
            <Badge variant="secondary" className="text-[9px] h-4 uppercase bg-slate-100 text-slate-500">
              {r.storeType}
            </Badge>
          </div>
        </div>
      ) 
    },
    { 
      key: 'contact', 
      label: 'Communication', 
      render: (r) => (
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Mail size={12}/> {r.contact?.email || 'N/A'}</span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Phone size={12}/> {r.contact?.phone || 'N/A'}</span>
        </div>
      ) 
    },
    {
      key: 'status',
      label: 'Security Status',
      render: (row) => (
        <Badge className={cn(
          "px-2 py-0.5 rounded-full font-black text-[10px] border",
          row.status === 'ACTIVE' ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-red-50 text-red-600 border-red-200"
        )}>
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Management',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button 
            size="sm" 
            variant="outline" 
            className="h-8 text-[11px] font-bold"
            onClick={() => handleModerate(row)}
          >
            {row.status === 'ACTIVE' ? <ShieldAlert size={14} className="mr-1 text-red-500"/> : <CheckCircle2 size={14} className="mr-1 text-emerald-500"/>}
            {row.status === 'ACTIVE' ? 'Block' : 'Activate'}
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-indigo-600" onClick={() => openEdit(row)}>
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
      <PageHeader title="Store Registry" description="Global administration of business entities.">
        <Button onClick={openCreate} className="bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200">
          <Plus size={18} className="mr-2" /> New Registration
        </Button>
      </PageHeader>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <Input 
            placeholder="Search brands..." 
            className="pl-9 bg-slate-50 border-none focus-visible:ring-indigo-500" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Total Stores: {filteredStores.length}
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <DataTable columns={columns} data={filteredStores} isLoading={isLoading} />
      </div>

      <StoreFormModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        editStore={editStore} 
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
        title="Confirm Deletion"
        description={`Are you absolutely sure? This will purge "${deleteTarget?.brand}" and all associated data from the cluster.`}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default AdminStoreManagement;