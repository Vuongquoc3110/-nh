import React, { useState } from 'react';
import Layout from '../components/Layout';
import { mockTables, mockOrders } from '../utils/mockData';
import { 
  Users, 
  Plus, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Coffee,
  MapPin,
  ArrowRight
} from 'lucide-react';
// import { Table } from '../types';

const WaiterDashboard: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState('Tất cả');
  
  const zones = ['Tất cả', 'Khu A', 'Khu B', 'Khu C (VIP)'];
  
  const filteredTables = selectedZone === 'Tất cả' 
    ? mockTables 
    : mockTables.filter(table => table.zone === selectedZone);

  const getTableStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-yellow-500';
      case 'cleaning': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getTableStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Trống';
      case 'occupied': return 'Có khách';
      case 'reserved': return 'Đã đặt';
      case 'cleaning': return 'Dọn dẹp';
      default: return status;
    }
  };

  // Removed unused function

  const getOrderStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Chờ xác nhận';
      case 'confirmed': return 'Đã xác nhận';
      case 'preparing': return 'Đang pha chế';
      case 'ready': return 'Sẵn sàng';
      case 'served': return 'Đã phục vụ';
      default: return status;
    }
  };

  const pendingOrders = mockOrders.filter(order => 
    order.status === 'pending' || order.status === 'confirmed'
  );
  
  const readyOrders = mockOrders.filter(order => order.status === 'ready');

  return (
    <Layout title="Phục vụ">
      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Bàn trống</p>
                <p className="text-2xl font-bold text-green-500">
                  {mockTables.filter(t => t.status === 'available').length}
                </p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Có khách</p>
                <p className="text-2xl font-bold text-red-500">
                  {mockTables.filter(t => t.status === 'occupied').length}
                </p>
              </div>
              <Coffee className="h-8 w-8 text-red-500" />
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Chờ phục vụ</p>
                <p className="text-2xl font-bold text-orange-500">{readyOrders.length}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Đơn chờ</p>
                <p className="text-2xl font-bold text-yellow-500">{pendingOrders.length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Table Map */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Sơ đồ bàn
              </h3>
              
              {/* Zone Filter */}
              <select 
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="input text-sm"
              >
                {zones.map(zone => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {filteredTables.map((table) => (
                <div
                  key={table.id}
                  className={`relative p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer hover:scale-105 ${
                    table.status === 'available' 
                      ? 'border-green-500 bg-green-500/10' 
                      : table.status === 'occupied'
                      ? 'border-red-500 bg-red-500/10'
                      : table.status === 'reserved'
                      ? 'border-yellow-500 bg-yellow-500/10'
                      : 'border-gray-500 bg-gray-500/10'
                  }`}
                >
                  <div className="text-center">
                    <div className="font-bold text-white text-lg">{table.number}</div>
                    <div className="text-xs text-gray-400">{table.capacity} chỗ</div>
                    <div className={`text-xs mt-1 ${
                      table.status === 'available' ? 'text-green-400' :
                      table.status === 'occupied' ? 'text-red-400' :
                      table.status === 'reserved' ? 'text-yellow-400' :
                      'text-gray-400'
                    }`}>
                      {getTableStatusText(table.status)}
                    </div>
                  </div>
                  
                  {/* Status indicator */}
                  <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ${getTableStatusColor(table.status)}`}></div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex justify-center">
              <button className="btn-primary flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Thêm bàn mới
              </button>
            </div>
          </div>

          {/* Orders to Serve */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Đơn cần phục vụ
            </h3>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {readyOrders.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <CheckCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Không có đơn nào cần phục vụ</p>
                </div>
              ) : (
                readyOrders.map((order) => {
                  const table = mockTables.find(t => t.id === order.tableId);
                  return (
                    <div key={order.id} className="bg-dark-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-white">
                            Bàn {table?.number || 'Mang đi'}
                          </span>
                          <span className={`text-sm px-2 py-1 rounded-full bg-green-500/20 text-green-400`}>
                            Sẵn sàng
                          </span>
                        </div>
                        <span className="text-sm text-gray-400">
                          {new Date(order.createdAt).toLocaleTimeString('vi-VN', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                      
                      <div className="space-y-1 mb-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-gray-300">
                              {item.quantity}x {item.menuItem.name}
                            </span>
                            <span className="text-primary-500">
                              {item.price.toLocaleString('vi-VN')}đ
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-white">
                          Tổng: {order.total.toLocaleString('vi-VN')}đ
                        </span>
                        <button className="btn-primary text-sm px-3 py-1 flex items-center">
                          Phục vụ
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            Đơn hàng đang xử lý
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingOrders.map((order) => {
              const table = mockTables.find(t => t.id === order.tableId);
              return (
                <div key={order.id} className="bg-dark-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-white">
                      Bàn {table?.number || 'Mang đi'}
                    </span>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      order.status === 'pending' 
                        ? 'bg-yellow-500/20 text-yellow-400' 
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {getOrderStatusText(order.status)}
                    </span>
                  </div>
                  
                  <div className="space-y-1 mb-3">
                    {order.items.slice(0, 2).map((item) => (
                      <div key={item.id} className="text-sm text-gray-300">
                        {item.quantity}x {item.menuItem.name}
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <div className="text-sm text-gray-400">
                        +{order.items.length - 2} món khác
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">
                      {new Date(order.createdAt).toLocaleTimeString('vi-VN', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                    <span className="font-medium text-primary-500">
                      {order.total.toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default WaiterDashboard;