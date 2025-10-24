import React, { useState } from 'react';
import Layout from '../components/Layout';
import { mockTables, mockMenuItems } from '../utils/mockData';
import { 
  CreditCard, 
  Calculator, 
  Receipt, 
  Users, 
  Coffee,
  Plus,
  Minus,
  ShoppingCart,
  DollarSign
} from 'lucide-react';
import { Table, MenuItem, CartItem } from '../types';

const CashierDashboard: React.FC = () => {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const occupiedTables = mockTables.filter(table => table.status === 'occupied');
  const categories = ['Tất cả', 'Cà phê', 'Trà sữa', 'Sinh tố', 'Đồ ăn', 'Tráng miệng'];
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredItems = selectedCategory === 'Tất cả' 
    ? mockMenuItems 
    : mockMenuItems.filter(item => item.category === selectedCategory);

  const addToCart = (menuItem: MenuItem) => {
    const existingItem = cart.find(item => item.menuItem.id === menuItem.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.menuItem.id === menuItem.id 
          ? { ...item, quantity: item.quantity + 1, price: (item.quantity + 1) * menuItem.price }
          : item
      ));
    } else {
      setCart([...cart, {
        menuItem,
        quantity: 1,
        modifiers: [],
        price: menuItem.price
      }]);
    }
  };

  const updateQuantity = (itemId: string, change: number) => {
    setCart(cart.map(item => {
      if (item.menuItem.id === itemId) {
        const newQuantity = Math.max(0, item.quantity + change);
        if (newQuantity === 0) {
          return null;
        }
        return {
          ...item,
          quantity: newQuantity,
          price: newQuantity * item.menuItem.price
        };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const getTableStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-yellow-500';
      case 'cleaning': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Layout title="Thu ngân">
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Panel - Tables */}
        <div className="w-1/4 bg-dark-800 border-r border-dark-700 p-4">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Bàn đang phục vụ
          </h3>
          <div className="space-y-2">
            {occupiedTables.map((table) => (
              <button
                key={table.id}
                onClick={() => setSelectedTable(table)}
                className={`w-full p-3 rounded-lg text-left transition-colors duration-200 ${
                  selectedTable?.id === table.id 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-dark-700 hover:bg-dark-600 text-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Bàn {table.number}</div>
                    <div className="text-sm opacity-75">{table.zone}</div>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${getTableStatusColor(table.status)}`}></div>
                </div>
              </button>
            ))}
            
            {/* New Order Button */}
            <button
              onClick={() => setSelectedTable(null)}
              className="w-full p-3 rounded-lg bg-green-600 hover:bg-green-700 text-white transition-colors duration-200 flex items-center justify-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Đơn mới
            </button>
          </div>
        </div>

        {/* Center Panel - Menu */}
        <div className="flex-1 p-4">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Coffee className="h-5 w-5 mr-2" />
              Menu
            </h3>
            
            {/* Category Filter */}
            <div className="flex space-x-2 mb-4 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary-500 text-white'
                      : 'bg-dark-700 hover:bg-dark-600 text-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[calc(100vh-12rem)] overflow-y-auto">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className="card p-4 hover:bg-dark-700 transition-colors duration-200 text-left"
              >
                <div className="text-3xl mb-2">{item.image}</div>
                <div className="font-medium text-white mb-1">{item.name}</div>
                <div className="text-sm text-gray-400 mb-2 line-clamp-2">{item.description}</div>
                <div className="text-primary-500 font-semibold">
                  {item.price.toLocaleString('vi-VN')}đ
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel - Cart */}
        <div className="w-1/3 bg-dark-800 border-l border-dark-700 p-4 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <ShoppingCart className="h-5 w-5 mr-2" />
            Đơn hàng {selectedTable ? `- Bàn ${selectedTable.number}` : '(Mang đi)'}
          </h3>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto space-y-2 mb-4">
            {cart.length === 0 ? (
              <div className="text-center text-gray-400 py-8">
                <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Chưa có món nào được chọn</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.menuItem.id} className="bg-dark-700 rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="font-medium text-white">{item.menuItem.name}</div>
                      <div className="text-sm text-primary-500">
                        {item.menuItem.price.toLocaleString('vi-VN')}đ
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.menuItem.id, -1)}
                        className="w-8 h-8 rounded-full bg-dark-600 hover:bg-dark-500 flex items-center justify-center"
                      >
                        <Minus className="h-4 w-4 text-white" />
                      </button>
                      <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.menuItem.id, 1)}
                        className="w-8 h-8 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center"
                      >
                        <Plus className="h-4 w-4 text-white" />
                      </button>
                    </div>
                    <div className="text-white font-semibold">
                      {item.price.toLocaleString('vi-VN')}đ
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Total and Actions */}
          {cart.length > 0 && (
            <div className="border-t border-dark-700 pt-4 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span className="text-white">Tổng cộng:</span>
                <span className="text-primary-500">{getTotalAmount().toLocaleString('vi-VN')}đ</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <button className="btn-secondary flex items-center justify-center">
                  <Calculator className="h-4 w-4 mr-2" />
                  Tính tiền
                </button>
                <button 
                  onClick={() => setShowPayment(true)}
                  className="btn-primary flex items-center justify-center"
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Thanh toán
                </button>
              </div>
              
              <button className="btn-secondary w-full flex items-center justify-center">
                <Receipt className="h-4 w-4 mr-2" />
                In hóa đơn
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-dark-800 rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-white mb-4">Thanh toán</h3>
            
            <div className="space-y-4">
              <div className="bg-dark-700 rounded-lg p-4">
                <div className="flex justify-between text-white mb-2">
                  <span>Tổng tiền:</span>
                  <span className="font-semibold">{getTotalAmount().toLocaleString('vi-VN')}đ</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <button className="btn-primary flex items-center justify-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Tiền mặt
                </button>
                <button className="btn-secondary flex items-center justify-center">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Thẻ
                </button>
              </div>
              
              <div className="flex space-x-2">
                <button 
                  onClick={() => setShowPayment(false)}
                  className="flex-1 btn-secondary"
                >
                  Hủy
                </button>
                <button 
                  onClick={() => {
                    setShowPayment(false);
                    setCart([]);
                  }}
                  className="flex-1 btn-primary"
                >
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CashierDashboard;