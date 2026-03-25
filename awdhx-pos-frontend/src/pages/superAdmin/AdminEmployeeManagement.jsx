import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  Plus, Pencil, Trash2, Mail, 
  Store, Building, GitBranch, Phone
} from 'lucide-react';

import {
  useGetStoreEmployeesQuery,
  useDeleteEmployeeMutation,
} from '@/features/users/userApi';
import { useGetAllStoresQuery } from '@/features/store/storeApi';

import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select, SelectContent, SelectItem, 
  SelectTrigger, SelectValue 
} from '@/components/ui/select';
import EmployeeFormModal from './components/EmployeeFormModal';

const AdminEmployeeManagement = () => {
  const [viewStoreId, setViewStoreId] = useState('');

  const { data: stores = [] } = useGetAllStoresQuery();
  const { data: employees = [], isLoading: loadingEmployees } = useGetStoreEmployeesQuery(viewStoreId, {
    skip: !viewStoreId 
  });
  
  const [deleteEmployee] = useDeleteEmployeeMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (stores.length > 0 && !viewStoreId) {
      setViewStoreId(stores[0].id.toString());
    }
  }, [stores, viewStoreId]);

  const openCreate = () => {
    setEditEmployee(null);
    setModalOpen(true);
  };

  const openEdit = (emp) => {
    setEditEmployee(emp);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    if (deleteTarget) {
      try {
        await deleteEmployee(deleteTarget.id).unwrap();
        toast.success('Employee removed from system');
      } catch {
        toast.error('Failed to delete employee');
      } finally {
        setDeleteTarget(null);
      }
    }
  };

  const columns = [
    { 
      key: 'fullName', 
      label: 'Employee Contact', 
      render: (r) => (
        <div className="flex items-center gap-3 py-1">
          <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center font-bold text-indigo-600 border border-indigo-100 dark:border-indigo-800">
            {r.fullName?.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{r.fullName}</p>
            <div className="flex flex-col text-[11px] text-slate-500 mt-0.5 space-y-0.5">
              <span className="flex items-center gap-1.5"><Mail size={10}/> {r.email}</span>
              {r.phone && <span className="flex items-center gap-1.5"><Phone size={10}/> {r.phone}</span>}
            </div>
          </div>
        </div>
      ) 
    },
    {
      key: 'role',
      label: 'System Role',
      render: (r) => (
        <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200 uppercase text-[10px] tracking-wider font-bold">
          {r.role?.replace('ROLE_', '')?.replace(/_/g, ' ')}
        </Badge>
      )
    },
    {
      key: 'assignment',
      label: 'Assigned Locations',
      render: (r) => (
        <div className="flex flex-col gap-1.5">
          {r.store && (
            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 w-fit text-[10px]">
              <Store size={10} className="mr-1"/> {r.store.brand}
            </Badge>
          )}
          {r.branch ? (
            <Badge className="bg-blue-50 text-blue-700 border-blue-200 w-fit text-[10px]">
              <GitBranch size={10} className="mr-1"/> {r.branch.name || r.branch.branchName || `Branch #${r.branch.id}`}
            </Badge>
          ) : (
            <span className="text-[10px] text-slate-400 italic px-1">No Specific Branch</span>
          )}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Management',
      render: (row) => (
        <div className="flex items-center gap-1">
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
      <PageHeader title="Employee Management" description="Manage access, roles, and store assignments globally.">
        <Button onClick={openCreate} className="bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200">
          <Plus size={18} className="mr-2" /> Add Employee
        </Button>
      </PageHeader>

      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
            <Building size={18} />
            <span>Select Store Context:</span>
          </div>
          <Select value={viewStoreId} onValueChange={setViewStoreId}>
            <SelectTrigger className="w-[250px] bg-slate-50">
              <SelectValue placeholder="Select a store to view employees" />
            </SelectTrigger>
            <SelectContent>
              {stores.map(store => (
                <SelectItem key={store.id} value={store.id.toString()}>
                  {store.brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {!viewStoreId ? (
          <div className="p-10 text-center text-slate-500">Please select a store above to view its employees.</div>
        ) : (
          <DataTable columns={columns} data={employees} isLoading={loadingEmployees} emptyMessage="No employees found for this store." />
        )}
      </div>

      <EmployeeFormModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        editEmployee={editEmployee} 
        viewStoreId={viewStoreId} 
        stores={stores} 
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
        title="Terminate Employee"
        description={`Are you sure you want to delete ${deleteTarget?.fullName}? Their system access will be revoked immediately.`}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default AdminEmployeeManagement;