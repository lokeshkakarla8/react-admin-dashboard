import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area,
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Users, DollarSign, TrendingUp, Package } from 'lucide-react';
import KPICard from '../components/UI/KPICard';
import ChartCard from '../components/UI/ChartCard';
import { ApiService } from '../services/api';

// Define proper interfaces for all data types
interface Stat {
  label: string;
  value: number | string;
}

interface Sale {
  date: string;
  amount: number;
  products: number;
  customers: number;
}

interface Revenue {
  month: string;
  amount: number;
  growth: number;
}

interface Demographic {
  ageGroup: string;
  percentage: number;
  count: number;
}

interface Product {
  name: string;
  sales: number;
  stock: number;
  category: string;
  price: number;
  status: string;
}

interface DashboardStats {
  totalUsers: number;
  totalSales: number;
  totalRevenue: number;
  growthPercentage: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalSales: 0,
    totalRevenue: 0,
    growthPercentage: 0
  });
  const [salesData, setSalesData] = useState<Sale[]>([]);
  const [revenueData, setRevenueData] = useState<Revenue[]>([]);
  const [userDemographics, setUserDemographics] = useState<Demographic[]>([]);
  const [productData, setProductData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsData, sales, revenue, demographics, products] = await Promise.all([
          ApiService.getDashboardStats(),
          ApiService.getSales(),
          ApiService.getRevenue(),
          ApiService.getUserDemographics(),
          ApiService.getProducts()
        ]);

        setStats(statsData);
        setSalesData(sales.slice(-7)); // Last 7 days
        setRevenueData(revenue);
        setUserDemographics(demographics);
        setProductData(products.slice(0, 5)); // Top 5 products
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Users"
          value={stats.totalUsers}
          change={12.5}
          changeType="increase"
          icon={Users}
          color="blue"
        />
        <KPICard
          title="Total Sales"
          value={`$${stats.totalSales.toLocaleString()}`}
          change={8.2}
          changeType="increase"
          icon={DollarSign}
          color="green"
        />
        <KPICard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          change={stats.growthPercentage}
          changeType={stats.growthPercentage >= 0 ? "increase" : "decrease"}
          icon={TrendingUp}
          color="purple"
        />
        <KPICard
          title="Active Products"
          value={productData.length}
          change={-2.1}
          changeType="decrease"
          icon={Package}
          color="yellow"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <ChartCard title="Sales Trend (Last 7 Days)">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#6B7280' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#6B7280' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <Tooltip 
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Sales']}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ 
                  backgroundColor: '#F9FAFB', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorSales)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Product Performance Chart */}
        <ChartCard title="Product Performance">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={productData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#6B7280' }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#6B7280' }}
              />
              <Tooltip 
                formatter={(value: number) => [value, 'Sales']}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ 
                  backgroundColor: '#F9FAFB', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="sales" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Demographics */}
        <ChartCard title="User Demographics">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={userDemographics}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(props: any) => `${props.ageGroup}: ${props.percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {userDemographics.map((entry: Demographic, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number, name: string, props: any) => [
                  `${value} users (${props.payload.percentage}%)`,
                  props.payload.ageGroup
                ]}
                contentStyle={{ 
                  backgroundColor: '#F9FAFB', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Revenue Growth */}
        <ChartCard title="Monthly Revenue Growth">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#6B7280' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#6B7280' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ 
                  backgroundColor: '#F9FAFB', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#8B5CF6"
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#8B5CF6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};

export default Dashboard;
