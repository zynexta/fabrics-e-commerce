import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

const STATUS_OPTIONS = [
  'pending',
  'confirmed',
  'processing',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
  'return_requested',
  'returned',
];

export default function OrdersPage() {
  const qc = useQueryClient();
  const { addToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', statusFilter],
    queryFn: async () =>
      (await api.get('/admin/orders', { params: { status: statusFilter || undefined } })).data.data,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => api.patch(`/admin/orders/${id}/status`, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-orders'] });
      addToast('Order status updated');
    },
    onError: (err) => addToast(err.response?.data?.message || 'Invalid transition', 'error'),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Fulfillment</p>
          <h1 className="font-serif text-3xl text-[#282521]">Orders</h1>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-[#FFFFFF] border border-[#282521]/15 text-xs uppercase tracking-[0.12em]"
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-[#FFFFFF] border border-[#282521]/10 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#282521]/10 text-[10px] uppercase tracking-[0.16em] text-[#282521]/60">
              <th className="py-3.5 px-4">Order #</th>
              <th className="py-3.5 px-4">Customer</th>
              <th className="py-3.5 px-4">Items</th>
              <th className="py-3.5 px-4">Payment</th>
              <th className="py-3.5 px-4">Total</th>
              <th className="py-3.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#282521]/8">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-[#282521]/50">
                  Loading orders...
                </td>
              </tr>
            ) : (
              (data?.orders || []).map((o) => (
                <tr key={o._id}>
                  <td className="py-3 px-4 font-medium">{o.orderNumber}</td>
                  <td className="py-3 px-4">
                    <p className="font-medium">{o.customerName}</p>
                    <p className="text-[#282521]/55">{o.customerEmail}</p>
                  </td>
                  <td className="py-3 px-4">{o.items?.length || 0} items</td>
                  <td className="py-3 px-4 uppercase text-[10px]">
                    {o.paymentMethod} · {o.paymentStatus}
                  </td>
                  <td className="py-3 px-4 font-medium">₹{o.total.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4">
                    <select
                      value={o.orderStatus}
                      onChange={(e) => statusMutation.mutate({ id: o._id, status: e.target.value })}
                      className="px-2.5 py-1.5 border border-[#282521]/20 bg-white text-[11px] uppercase"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
