import React, { useState, useEffect, useMemo } from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';

export default function Dashboard({ products = [], orders = [] }) {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalInventory: 0,
    activeOrders: 0,
    topCategory: 'N/A'
  });

  // Calculate statistics
  useEffect(() => {
    const sales = orders.reduce((acc, order) => {
      const product = products.find(p => p.name === order.productName);
      return acc + (product ? parseFloat(product.price) * parseInt(order.quantity) : 0);
    }, 0);

    const inventoryValue = products.reduce((acc, p) => acc + parseFloat(p.price), 0);

    // Find top category
    const catCounts = {};
    products.forEach(p => {
      catCounts[p.category] = (catCounts[p.category] || 0) + 1;
    });
    const topCat = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    setStats({
      totalSales: sales,
      totalInventory: inventoryValue,
      activeOrders: orders.length,
      topCategory: topCat
    });
  }, [products, orders]);

  // Mock data for charts if real data is insufficient
  const salesTrendData = useMemo(() => {
    if (orders.length < 3) {
      return [
        { name: 'Mon', sales: 400 },
        { name: 'Tue', sales: 300 },
        { name: 'Wed', sales: 600 },
        { name: 'Thu', sales: 800 },
        { name: 'Fri', sales: 500 },
        { name: 'Sat', sales: 900 },
        { name: 'Sun', sales: 700 },
      ];
    }
    // Simple grouping by date (mocking some dates if they don't exist or just using the ones we have)
    return orders.map((o, i) => ({ name: o.orderDate || `Order ${i+1}`, sales: 100 * (i + 1) }));
  }, [orders]);

  const categoryData = useMemo(() => {
    const cats = {};
    products.forEach(p => {
      cats[p.category] = (cats[p.category] || 0) + 1;
    });
    const data = Object.entries(cats).map(([name, value]) => ({ name, value }));
    return data.length > 0 ? data : [
      { name: 'Electronics', value: 400 },
      { name: 'Fashion', value: 300 },
      { name: 'Home', value: 300 },
      { name: 'Office', value: 200 },
    ];
  }, [products]);

  const COLORS = ['#7367F0', '#28C76F', '#FF9F43', '#EA5455', '#00CFE8'];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header Section */}
      <div id="dashboardHeader" className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-[#7367F0] to-[#9e95f5] text-white shadow-xl shadow-[#7367F0]/20">
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">Enterprise Analytics</h2>
          <p className="text-white/80 font-medium max-w-md">Real-time insights into your inventory performance and customer demand.</p>
        </div>
        <div className="absolute top-[-20%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[-5%] w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Sales" 
          value={`$${stats.totalSales.toLocaleString()}`} 
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />} 
          color="text-[#7367F0]"
          bgColor="bg-[#7367F0]/10"
        />
        <StatCard 
          title="Inventory Value" 
          value={`$${stats.totalInventory.toLocaleString()}`} 
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />} 
          color="text-emerald-500"
          bgColor="bg-emerald-500/10"
        />
        <StatCard 
          title="Active Orders" 
          value={stats.activeOrders} 
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />} 
          color="text-orange-500"
          bgColor="bg-orange-500/10"
        />
        <StatCard 
          title="Top Category" 
          value={stats.topCategory} 
          icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />} 
          color="text-sky-500"
          bgColor="bg-sky-500/10"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Trend Chart */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Sales Trend</h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Weekly Performance</p>
            </div>
            <div className="px-4 py-2 bg-gray-50 rounded-xl text-xs font-bold text-gray-500 border border-gray-100">
              Last 7 Days
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrendData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7367F0" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#7367F0" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#9CA3AF', fontSize: 12, fontWeight: 500}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#9CA3AF', fontSize: 12, fontWeight: 500}}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#7367F0" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution Chart */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Inventory Split</h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">By Category</p>
            </div>
          </div>
          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {categoryData.slice(0, 4).map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                <span className="text-xs font-bold text-gray-500 truncate">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, bgColor }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/30 hover:shadow-2xl hover:shadow-[#7367F0]/10 transition-all hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <div className={`p-3 ${bgColor} rounded-2xl ${color}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {icon}
          </svg>
        </div>
        <div className="overflow-hidden">
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{title}</p>
          <p className="text-xl font-extrabold text-gray-800 mt-0.5">{value}</p>
        </div>
      </div>
    </div>
  );
}
