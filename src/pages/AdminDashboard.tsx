import React from 'react';
import Layout from '../components/Layout';
import { 
  BarChart3, 
  Users, 
  Coffee, 
  DollarSign, 
  TrendingUp, 
  Clock,
  Package,
  AlertTriangle
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Doanh thu hôm nay',
      value: '2,450,000đ',
      change: '+12%',
      icon: DollarSign,
      color: 'text-green-500'
    },
    {
      title: 'Đơn hàng',
      value: '156',
      change: '+8%',
      icon: Coffee,
      color: 'text-blue-500'
    },
    {
      title: 'Khách hàng',
      value: '89',
      change: '+15%',
      icon: Users,
      color: 'text-purple-500'
    },
    {
      title: 'Thời gian chờ TB',
      value: '12 phút',
      change: '-5%',
      icon: Clock,
      color: 'text-primary-500'
    }
  ];

  const topItems = [
    { name: 'Cà phê sữa', sold: 45, revenue: '1,350,000đ' },
    { name: 'Trà sữa truyền thống', sold: 32, revenue: '1,120,000đ' },
    { name: 'Cappuccino', sold: 28, revenue: '1,260,000đ' },
    { name: 'Latte', sold: 24, revenue: '1,200,000đ' }
  ];

  const lowStockItems = [
    { name: 'Cà phê hạt', current: 2, min: 5, unit: 'kg' },
    { name: 'Sữa tươi', current: 8, min: 10, unit: 'lít' },
    { name: 'Đường', current: 1, min: 3, unit: 'kg' }
  ];

  return (
    <Layout title="Tổng quan quản trị">
      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change} so với hôm qua
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-dark-700 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Món bán chạy */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Món bán chạy hôm nay</h3>
              <TrendingUp className="h-5 w-5 text-primary-500" />
            </div>
            <div className="space-y-4">
              {topItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                  <div>
                    <div className="font-medium text-white">{item.name}</div>
                    <div className="text-sm text-gray-400">Đã bán: {item.sold}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-primary-500">{item.revenue}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cảnh báo tồn kho */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Cảnh báo tồn kho</h3>
              <AlertTriangle className="h-5 w-5 text-red-500" />
            </div>
            <div className="space-y-4">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <div>
                    <div className="font-medium text-white">{item.name}</div>
                    <div className="text-sm text-gray-400">Tối thiểu: {item.min} {item.unit}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-red-400">{item.current} {item.unit}</div>
                    <div className="text-xs text-red-500">Cần nhập thêm</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Biểu đồ doanh thu */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Doanh thu 7 ngày qua</h3>
            <BarChart3 className="h-5 w-5 text-primary-500" />
          </div>
          <div className="h-64 flex items-end justify-between space-x-2">
            {[65, 45, 78, 52, 89, 67, 95].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-primary-500 rounded-t-lg transition-all duration-300 hover:bg-primary-400"
                  style={{ height: `${height}%` }}
                ></div>
                <div className="text-xs text-gray-400 mt-2">
                  {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][index]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="card p-4 hover:bg-dark-700 transition-colors duration-200 text-center">
            <Package className="h-8 w-8 text-primary-500 mx-auto mb-2" />
            <div className="text-sm font-medium text-white">Quản lý kho</div>
          </button>
          <button className="card p-4 hover:bg-dark-700 transition-colors duration-200 text-center">
            <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-sm font-medium text-white">Nhân viên</div>
          </button>
          <button className="card p-4 hover:bg-dark-700 transition-colors duration-200 text-center">
            <BarChart3 className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-sm font-medium text-white">Báo cáo</div>
          </button>
          <button className="card p-4 hover:bg-dark-700 transition-colors duration-200 text-center">
            <Coffee className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-sm font-medium text-white">Menu</div>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;