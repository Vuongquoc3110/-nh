import React, { useState } from 'react';
import Layout from '../components/Layout';
import { mockMenuItems, mockModifiers } from '../utils/mockData';
import { 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Star,
  CreditCard,
  X
} from 'lucide-react';
import { MenuItem, CartItem, SelectedModifier } from '../types';

const CustomerDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showItemModal, setShowItemModal] = useState(false);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);

  const categories = ['Tất cả', 'Cà phê', 'Trà sữa', 'Sinh tố', 'Đồ ăn', 'Tráng miệng'];

  // Filter items based on search and category
  const filteredItems = mockMenuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || item.category === selectedCategory;
    return matchesSearch && matchesCategory && item.available;
  });

  const openItemModal = (item: MenuItem) => {
    setSelectedItem(item);
    setSelectedModifiers([]);
    setShowItemModal(true);
  };

  const closeItemModal = () => {
    setSelectedItem(null);
    setShowItemModal(false);
    setSelectedModifiers([]);
  };

  const handleModifierChange = (modifierId: string, optionId: string) => {
    const modifier = mockModifiers.find(m => m.id === modifierId);
    const option = modifier?.options.find(o => o.id === optionId);
    
    if (!modifier || !option) return;

    setSelectedModifiers(prev => {
      // Remove existing modifier of same type
      const filtered = prev.filter(m => m.modifierId !== modifierId);
      
      // Add new modifier if not 'none' option
      if (optionId !== 'none' && optionId !== 'regular' && optionId !== 'no-sugar') {
        return [...filtered, {
          modifierId,
          optionId,
          name: option.name,
          price: option.price
        }];
      }
      
      return filtered;
    });
  };

  const calculateItemPrice = () => {
    if (!selectedItem) return 0;
    const modifierPrice = selectedModifiers.reduce((total, mod) => total + mod.price, 0);
    return selectedItem.price + modifierPrice;
  };

  const addToCart = (item: MenuItem, modifiers: SelectedModifier[] = []) => {
    const price = item.price + modifiers.reduce((total, mod) => total + mod.price, 0);
    
    // Check if same item with same modifiers exists
    const existingItemIndex = cart.findIndex(cartItem => 
      cartItem.menuItem.id === item.id &&
      JSON.stringify(cartItem.modifiers) === JSON.stringify(modifiers)
    );

    if (existingItemIndex >= 0) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += 1;
      updatedCart[existingItemIndex].price += price;
      setCart(updatedCart);
    } else {
      setCart([...cart, {
        menuItem: item,
        quantity: 1,
        modifiers,
        price
      }]);
    }
  };

  const addItemToCart = () => {
    if (selectedItem) {
      addToCart(selectedItem, selectedModifiers);
      closeItemModal();
    }
  };

  const updateCartQuantity = (index: number, change: number) => {
    const updatedCart = [...cart];
    const item = updatedCart[index];
    const unitPrice = item.price / item.quantity;
    
    item.quantity = Math.max(0, item.quantity + change);
    item.price = item.quantity * unitPrice;
    
    if (item.quantity === 0) {
      updatedCart.splice(index, 1);
    }
    
    setCart(updatedCart);
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <Layout title="Menu khách hàng">
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        {/* Header with search and cart */}
        <div className="bg-dark-800 border-b border-dark-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Chào mừng đến Bacarap Coffee!</h2>
            <button
              onClick={() => setShowCart(true)}
              className="relative btn-primary flex items-center"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Giỏ hàng
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
          
          <div className="flex space-x-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm món ăn, thức uống..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
            
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Menu Grid - 4 items per row, 2 rows per item */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="card hover:bg-dark-700 transition-colors duration-200 cursor-pointer group">
                {/* First row - Image and basic info */}
                <div className="p-4 border-b border-dark-700">
                  <div className="text-center mb-3">
                    <div className="text-6xl mb-2">{item.image}</div>
                    <h3 className="font-semibold text-white text-lg mb-1">{item.name}</h3>
                    <div className="flex items-center justify-center space-x-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                      <span className="text-sm text-gray-400 ml-2">(4.8)</span>
                    </div>
                  </div>
                </div>
                
                {/* Second row - Description, price and actions */}
                <div className="p-4">
                  <p className="text-gray-400 text-sm mb-3 h-10 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-primary-500 font-bold text-xl">
                      {item.price.toLocaleString('vi-VN')}đ
                    </span>
                    {item.modifiers && item.modifiers.length > 0 && (
                      <span className="text-xs text-gray-500 bg-dark-600 px-2 py-1 rounded">
                        Có tùy chọn
                      </span>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => addToCart(item)}
                      className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Thêm
                    </button>
                    {item.modifiers && item.modifiers.length > 0 && (
                      <button
                        onClick={() => openItemModal(item)}
                        className="flex-1 btn-primary text-sm py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        Tùy chỉnh
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center text-gray-400 py-12">
              <Search className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Không tìm thấy món nào phù hợp</p>
              <p className="text-sm">Thử thay đổi từ khóa tìm kiếm hoặc danh mục</p>
            </div>
          )}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-dark-800 rounded-lg w-full max-w-md max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-dark-700">
              <h3 className="text-lg font-semibold text-white">Giỏ hàng của bạn</h3>
              <button
                onClick={() => setShowCart(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Giỏ hàng trống</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={index} className="bg-dark-700 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-white">{item.menuItem.name}</h4>
                          {item.modifiers.length > 0 && (
                            <div className="text-sm text-gray-400">
                              {item.modifiers.map(mod => mod.name).join(', ')}
                            </div>
                          )}
                        </div>
                        <div className="text-primary-500 font-semibold">
                          {item.price.toLocaleString('vi-VN')}đ
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateCartQuantity(index, -1)}
                            className="w-8 h-8 rounded-full bg-dark-600 hover:bg-dark-500 flex items-center justify-center"
                          >
                            <Minus className="h-4 w-4 text-white" />
                          </button>
                          <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(index, 1)}
                            className="w-8 h-8 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center"
                          >
                            <Plus className="h-4 w-4 text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="border-t border-dark-700 p-6">
                <div className="flex justify-between items-center text-lg font-semibold mb-4">
                  <span className="text-white">Tổng cộng:</span>
                  <span className="text-primary-500">{getTotalAmount().toLocaleString('vi-VN')}đ</span>
                </div>
                
                <button className="btn-primary w-full flex items-center justify-center py-3">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Thanh toán
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Item Customization Modal */}
      {showItemModal && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-dark-800 rounded-lg w-full max-w-lg max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-dark-700">
              <h3 className="text-lg font-semibold text-white">{selectedItem.name}</h3>
              <button
                onClick={closeItemModal}
                className="text-gray-400 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className="text-center mb-6">
                <div className="text-6xl mb-2">{selectedItem.image}</div>
                <p className="text-gray-400">{selectedItem.description}</p>
              </div>
              
              {selectedItem.modifiers?.map((modifier) => (
                <div key={modifier.id} className="mb-6">
                  <h4 className="font-medium text-white mb-3">{modifier.name}</h4>
                  <div className="space-y-2">
                    {modifier.options.map((option) => (
                      <label key={option.id} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600">
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name={modifier.id}
                            value={option.id}
                            onChange={() => handleModifierChange(modifier.id, option.id)}
                            className="mr-3"
                          />
                          <span className="text-white">{option.name}</span>
                        </div>
                        {option.price > 0 && (
                          <span className="text-primary-500">+{option.price.toLocaleString('vi-VN')}đ</span>
                        )}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-dark-700 p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-white font-medium">Giá:</span>
                <span className="text-primary-500 font-bold text-lg">
                  {calculateItemPrice().toLocaleString('vi-VN')}đ
                </span>
              </div>
              
              <button
                onClick={addItemToCart}
                className="btn-primary w-full flex items-center justify-center py-3"
              >
                <Plus className="h-5 w-5 mr-2" />
                Thêm vào giỏ hàng
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CustomerDashboard;