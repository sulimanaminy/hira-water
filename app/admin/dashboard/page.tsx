'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminDashboard() {
  const router = useRouter();

  // د لاګین حالت چک کول
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn');
    if (!isLoggedIn) {
      router.push('/admin/login');
    }
  }, []);

  const stats = [
    { title: 'Total Orders', value: '1,245', icon: '🛒', color: 'bg-blue-500' },
    { title: 'Total Sales', value: '$24,560', icon: '💰', color: 'bg-green-500' },
    { title: 'Active Customers', value: '3,652', icon: '👥', color: 'bg-purple-500' },
    { title: 'Total Products', value: '12', icon: '📦', color: 'bg-orange-500' },
    { title: 'Total Representatives', value: '28', icon: '👨‍💼', color: 'bg-cyan-500' },
    { title: 'Total Packs Sold', value: '8,432', icon: '🧃', color: 'bg-pink-500' },
  ];

  const recentOrders = [
    { id: '#1001', customer: 'Ahmed Khan', amount: '$30', status: 'Delivered', date: '2024-05-15' },
    { id: '#1002', customer: 'Fatima Zahra', amount: '$28', status: 'Processing', date: '2024-05-14' },
    { id: '#1003', customer: 'Mohammad Nasir', amount: '$18', status: 'Out for Delivery', date: '2024-05-14' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'Processing': return 'bg-yellow-100 text-yellow-800';
      case 'Out for Delivery': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      <div className="flex-1 p-6">
        {/* سرلیک */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500">Welcome back, Admin!</p>
        </div>
        
        {/* احصایوي کارتونه */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className={`${stat.color} rounded-xl p-4 text-white shadow-lg`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm opacity-90">{stat.title}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
                <span className="text-3xl opacity-80">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* وروستي امرونه */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{order.customer}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{order.amount}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}