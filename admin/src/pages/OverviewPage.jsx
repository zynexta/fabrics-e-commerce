import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { api } from '../services/api';

export default function OverviewPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: async () => {
      const res = await api.get('/admin/analytics');
      return res.data.data;
    },
  });

  const kpis = data?.kpis || {};

  const kpiCards = [
    { label: 'Collected Revenue', value: `₹${(kpis.collectedRevenue || 0).toLocaleString('en-IN')}` },
    { label: 'Unpaid / COD Pending', value: `₹${(kpis.unpaidOrdersAmount || 0).toLocaleString('en-IN')}` },
    { label: 'Refunded Amount', value: `₹${(kpis.refundedAmount || 0).toLocaleString('en-IN')}` },
    { label: 'Total Orders', value: kpis.totalOrders || 0 },
    { label: 'Completed Orders', value: kpis.completedOrders || 0 },
    { label: 'Pending Orders', value: kpis.pendingOrders || 0 },
    { label: 'Active Products', value: `${kpis.activeProducts || 0} / ${kpis.totalProducts || 0}` },
    { label: 'Low / Out of Stock', value: `${kpis.lowStockCount || 0} / ${kpis.outOfStockCount || 0}` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Real-Time Telemetry</p>
        <h1 className="font-serif text-3xl text-[#282521]">Atelier Overview</h1>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-24 bg-[#FFFFFF] border border-[#282521]/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((c) => (
              <div key={c.label} className="bg-[#FFFFFF] border border-[#282521]/10 p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#282521]/60 mb-2">
                  {c.label}
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-[#282521]">{c.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#282521]/10 p-6">
              <h2 className="font-serif text-xl text-[#282521] mb-4">Daily Revenue Trend</h2>
              {data?.salesTrend?.length > 0 ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.salesTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E4D7C5" />
                      <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#AD9065"
                        fill="#E4D7C5"
                        fillOpacity={0.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-xs text-[#282521]/60 py-16 text-center">
                  No order trend data in selected range yet.
                </p>
              )}
            </div>

            <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#282521]/10 p-6 space-y-4">
              <h2 className="font-serif text-xl text-[#282521]">Best-Selling Materials</h2>
              {data?.bestSellingProducts?.length > 0 ? (
                <div className="space-y-3">
                  {data.bestSellingProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between border-b border-[#282521]/8 pb-2.5 text-xs"
                    >
                      <div>
                        <p className="font-medium text-[#282521]">{p.name}</p>
                        <p className="text-[#282521]/55">{p.quantitySold} units sold</p>
                      </div>
                      <span className="font-medium">₹{p.revenue.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#282521]/60">No sales recorded yet.</p>
              )}
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#282521]/10 p-6">
            <h2 className="font-serif text-xl text-[#282521] mb-4">Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#282521]/10 text-[10px] uppercase tracking-[0.16em] text-[#282521]/60">
                    <th className="py-3 pr-4">Order #</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Order Status</th>
                    <th className="py-3 pr-4">Payment</th>
                    <th className="py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#282521]/8">
                  {(data?.recentOrders || []).map((o) => (
                    <tr key={o._id}>
                      <td className="py-3 pr-4 font-medium">{o.orderNumber}</td>
                      <td className="py-3 pr-4">{o.customerName}</td>
                      <td className="py-3 pr-4 uppercase text-[10px] tracking-[0.12em]">
                        {o.orderStatus}
                      </td>
                      <td className="py-3 pr-4 uppercase text-[10px] tracking-[0.12em]">
                        {o.paymentStatus}
                      </td>
                      <td className="py-3 text-right font-medium">
                        ₹{o.total.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
