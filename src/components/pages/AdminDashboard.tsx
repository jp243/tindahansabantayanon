import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  CheckCircle,
  XCircle,
  Eye,
  Search,
  Filter,
  Settings,
  Tag,
  Image,
  ChevronDown,
  AlertTriangle,
  BarChart3,
} from 'lucide-react';
import { sampleProducts, sampleStores, formatPrice } from '@/data/sampleData';

type TabType = 'overview' | 'users' | 'stores' | 'products' | 'orders' | 'categories' | 'settings';

interface AdminDashboardProps {
  onBack?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Demo stats
  const stats = {
    totalRevenue: 2567890,
    totalOrders: 1234,
    totalUsers: 5678,
    totalStores: 89,
    totalProducts: sampleProducts.length,
    pendingApprovals: 12,
    commissionEarned: 128394,
  };

  // Demo users
  const users = [
    { id: 1, name: 'Maria Santos', email: 'maria@email.com', role: 'customer', status: 'active', orders: 15 },
    { id: 2, name: 'Juan Dela Cruz', email: 'juan@email.com', role: 'vendor', status: 'active', orders: 0 },
    { id: 3, name: 'Ana Reyes', email: 'ana@email.com', role: 'customer', status: 'active', orders: 8 },
    { id: 4, name: 'Pedro Garcia', email: 'pedro@email.com', role: 'vendor', status: 'pending', orders: 0 },
    { id: 5, name: 'Lisa Tan', email: 'lisa@email.com', role: 'customer', status: 'banned', orders: 2 },
  ];

  // Demo pending approvals
  const pendingStores = [
    { id: 1, name: 'Tech Haven', vendor: 'John Smith', date: '2024-12-15' },
    { id: 2, name: 'Fashion Forward', vendor: 'Jane Doe', date: '2024-12-14' },
  ];

  const pendingProducts = [
    { id: 1, name: 'Wireless Headphones', store: 'Tech Haven', price: 2999, date: '2024-12-15' },
    { id: 2, name: 'Designer Bag', store: 'Fashion Forward', price: 4599, date: '2024-12-14' },
    { id: 3, name: 'Smart Watch', store: 'City Mart', price: 5999, date: '2024-12-13' },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'stores', label: 'Stores', icon: Store },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'banned':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ChevronDown className="w-5 h-5 rotate-90" />
              </button>
              <div>
                <h1 className="font-bold text-xl">Admin Dashboard</h1>
                <p className="text-xs text-gray-400">TindaPH Management Console</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {stats.pendingApprovals > 0 && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500/20 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm">{stats.pendingApprovals} pending approvals</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <nav className="bg-white rounded-xl shadow-sm p-4 sticky top-24">
              <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Mobile Tabs */}
            <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-gray-800 text-white'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-green-600" />
                      </div>
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{formatPrice(stats.totalRevenue)}</p>
                    <p className="text-sm text-gray-500">Total Revenue</p>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <ShoppingBag className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{stats.totalOrders.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Total Orders</p>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{stats.totalUsers.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Total Users</p>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <Store className="w-6 h-6 text-orange-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{stats.totalStores}</p>
                    <p className="text-sm text-gray-500">Active Stores</p>
                  </div>
                </div>

                {/* Commission Card */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Commission Earned (This Month)</p>
                      <p className="text-3xl font-bold mt-1">{formatPrice(stats.commissionEarned)}</p>
                    </div>
                    <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-8 h-8" />
                    </div>
                  </div>
                </div>

                {/* Pending Approvals */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Pending Stores */}
                  <div className="bg-white rounded-xl shadow-sm">
                    <div className="p-6 border-b flex items-center justify-between">
                      <h2 className="font-bold text-gray-800">Pending Store Approvals</h2>
                      <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">
                        {pendingStores.length}
                      </span>
                    </div>
                    <div className="p-4 space-y-3">
                      {pendingStores.map((store) => (
                        <div key={store.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{store.name}</p>
                            <p className="text-xs text-gray-500">by {store.vendor} • {store.date}</p>
                          </div>
                          <div className="flex gap-2">
                            <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pending Products */}
                  <div className="bg-white rounded-xl shadow-sm">
                    <div className="p-6 border-b flex items-center justify-between">
                      <h2 className="font-bold text-gray-800">Pending Product Approvals</h2>
                      <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">
                        {pendingProducts.length}
                      </span>
                    </div>
                    <div className="p-4 space-y-3">
                      {pendingProducts.map((product) => (
                        <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-800">{product.name}</p>
                            <p className="text-xs text-gray-500">
                              {product.store} • {formatPrice(product.price)}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Top Stores */}
                <div className="bg-white rounded-xl shadow-sm">
                  <div className="p-6 border-b">
                    <h2 className="font-bold text-gray-800">Top Performing Stores</h2>
                  </div>
                  <div className="p-4">
                    <div className="space-y-4">
                      {sampleStores.map((store, index) => (
                        <div key={store.id} className="flex items-center gap-4">
                          <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
                            {index + 1}
                          </span>
                          <img
                            src={store.logo_url}
                            alt={store.name}
                            className="w-12 h-12 rounded-xl object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-gray-800">{store.name}</p>
                            <p className="text-xs text-gray-500">{store.city}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-800">{formatPrice(Math.random() * 500000 + 100000)}</p>
                            <p className="text-xs text-gray-500">This month</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search users..."
                      className="w-full pl-10 pr-4 py-2.5 bg-white border rounded-xl focus:ring-2 focus:ring-gray-500 outline-none"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2.5 bg-white border rounded-xl hover:bg-gray-50 transition-colors">
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                            User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                            Role
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                            Orders
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {users.map((user) => (
                          <tr key={user.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                  <span className="font-semibold text-gray-600">{user.name[0]}</span>
                                </div>
                                <div>
                                  <p className="font-medium text-gray-800">{user.name}</p>
                                  <p className="text-xs text-gray-500">{user.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="capitalize text-sm text-gray-600">{user.role}</span>
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(
                                  user.status
                                )}`}
                              >
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">{user.orders}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                  <Eye className="w-4 h-4 text-gray-500" />
                                </button>
                                {user.status === 'active' ? (
                                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                    <XCircle className="w-4 h-4 text-red-500" />
                                  </button>
                                ) : (
                                  <button className="p-2 hover:bg-green-50 rounded-lg transition-colors">
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Stores Tab */}
            {activeTab === 'stores' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b">
                    <h2 className="font-bold text-gray-800">All Stores</h2>
                  </div>
                  <div className="p-4 grid md:grid-cols-2 gap-4">
                    {sampleStores.map((store) => (
                      <div key={store.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                        <img
                          src={store.logo_url}
                          alt={store.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-bold text-gray-800">{store.name}</h3>
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                store.is_approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                              }`}
                            >
                              {store.is_approved ? 'Approved' : 'Pending'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 mt-1">{store.city}, {store.province}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span>Rating: {store.rating_avg}</span>
                            <span>Products: {sampleProducts.filter(p => p.store_id === store.id).length}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                  <h2 className="font-bold text-gray-800">All Products ({sampleProducts.length})</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Product
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Store
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {sampleProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={product.images?.[0]?.url}
                                alt={product.name}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div>
                                <p className="font-medium text-gray-800">{product.name}</p>
                                <p className="text-xs text-gray-500">{product.sku}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{product.store?.name}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                            {formatPrice(product.sale_price || product.price)}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                product.is_approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                              }`}
                            >
                              {product.is_approved ? 'Approved' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <Eye className="w-4 h-4 text-gray-500" />
                              </button>
                              <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                <XCircle className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="font-bold text-gray-800 mb-6">Platform Settings</h2>
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Commission Rate (%)
                        </label>
                        <input
                          type="number"
                          defaultValue={5}
                          className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-gray-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Minimum Payout (PHP)
                        </label>
                        <input
                          type="number"
                          defaultValue={500}
                          className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-gray-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Flat Rate Shipping (PHP)
                        </label>
                        <input
                          type="number"
                          defaultValue={50}
                          className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-gray-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Free Shipping Threshold (PHP)
                        </label>
                        <input
                          type="number"
                          defaultValue={999}
                          className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-gray-500 outline-none"
                        />
                      </div>
                    </div>
                    <button className="px-6 py-2.5 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-900 transition-colors">
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs show placeholder */}
            {(activeTab === 'orders' || activeTab === 'categories') && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {activeTab === 'orders' ? (
                    <ShoppingBag className="w-8 h-8 text-gray-400" />
                  ) : (
                    <Tag className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {activeTab === 'orders' ? 'Orders Management' : 'Categories Management'}
                </h3>
                <p className="text-gray-500">This section is under development</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
