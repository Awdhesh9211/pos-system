import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useGetCurrentShiftQuery, useStartShiftMutation, useEndShiftMutation } from '@/features/shifts/shiftApi';
import PageHeader from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/utils/formatCurrency';
import toast from 'react-hot-toast';

const CashierShiftPage = () => {
    const { user } = useAuth();
    const cashierId = user?.id;
    const branchId = user?.branch?.id;

    // We can't actually query properly if cashierId doesn't exist, but it should.
    const { data: currentShift, isLoading, refetch } = useGetCurrentShiftQuery(cashierId, { skip: !cashierId });
    const [startShift, { isLoading: isStarting }] = useStartShiftMutation();
    const [endShift, { isLoading: isEnding }] = useEndShiftMutation();

    const handleStart = async () => {
        try {
            await startShift({ cashierId, branchId }).unwrap();
            toast.success("Shift started successfully!");
            refetch();
        } catch (err) {
            toast.error(err?.data?.message || "Could not start shift.");
        }
    };

    const handleEnd = async () => {
        if (!currentShift?.id) return;
        try {
            await endShift(currentShift.id).unwrap();
            toast.success("Shift ended successfully!");
            refetch();
        } catch (err) {
            toast.error(err?.data?.message || "Could not end shift.");
        }
    };

    if (isLoading) return <div className="p-6">Loading shift data...</div>;

    return (
        <div className="space-y-6 max-w-3xl mx-auto p-2">
            <PageHeader title="Shift Control" description="Manage your daily register sessions." />
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                {!currentShift || currentShift.endTime ? (
                    <div className="text-center space-y-4">
                        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-4xl">👋</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Hello, {user?.fullName}!</h2>
                        <p className="text-slate-500">You do not currently have an active shift. Open your register to start processing orders.</p>
                        
                        <Button 
                            onClick={handleStart} 
                            disabled={isStarting}
                            className="bg-orange-600 hover:bg-orange-700 mt-6 px-8 py-6 text-lg rounded-xl shadow-lg shadow-orange-500/30 font-bold"
                        >
                            {isStarting ? "Opening..." : "Open Register / Start Shift"}
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Active Shift</h2>
                                <p className="text-emerald-500 font-bold text-sm mt-1 animate-pulse">Running Session ●</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Started At</p>
                                <p className="text-xl font-semibold">{new Date(currentShift.startTime).toLocaleString()}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Opening Balance</p>
                                <p className="text-xl font-semibold text-orange-500">{formatCurrency(currentShift.openingBalance)}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Session ID</p>
                                <p className="text-lg font-mono bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded inline-flex">#{currentShift.id}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Branch</p>
                                <p className="text-lg">{user?.branch?.name || `Branch #${user?.branch?.id}`}</p>
                            </div>
                        </div>

                        <div className="pt-8 mt-4 border-t border-slate-200 dark:border-slate-800 text-center">
                            <Button 
                                onClick={handleEnd} 
                                disabled={isEnding}
                                variant="destructive"
                                className="px-8 py-6 text-lg rounded-xl shadow-lg shadow-red-500/20 font-bold"
                            >
                                {isEnding ? "Closing..." : "Close Register / End Shift"}
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CashierShiftPage;
