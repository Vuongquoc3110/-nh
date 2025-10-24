import { MenuItem, Table, Order, KitchenTicket, Modifier } from '../types';

// Mock modifiers
export const mockModifiers: Modifier[] = [
  {
    id: 'size',
    name: 'Kích thước',
    type: 'size',
    options: [
      { id: 'small', name: 'Nhỏ (S)', price: 0 },
      { id: 'medium', name: 'Vừa (M)', price: 5000 },
      { id: 'large', name: 'Lớn (L)', price: 10000 }
    ]
  },
  {
    id: 'milk',
    name: 'Loại sữa',
    type: 'topping',
    options: [
      { id: 'regular', name: 'Sữa thường', price: 0 },
      { id: 'oat', name: 'Sữa yến mạch', price: 8000 },
      { id: 'almond', name: 'Sữa hạnh nhân', price: 8000 },
      { id: 'coconut', name: 'Sữa dừa', price: 6000 }
    ]
  },
  {
    id: 'sugar',
    name: 'Độ ngọt',
    type: 'extra',
    options: [
      { id: 'no-sugar', name: 'Không đường', price: 0 },
      { id: 'less-sugar', name: 'Ít đường', price: 0 },
      { id: 'normal-sugar', name: 'Bình thường', price: 0 },
      { id: 'extra-sugar', name: 'Nhiều đường', price: 0 }
    ]
  },
  {
    id: 'topping',
    name: 'Topping',
    type: 'topping',
    options: [
      { id: 'none', name: 'Không topping', price: 0 },
      { id: 'pearl', name: 'Trân châu', price: 8000 },
      { id: 'jelly', name: 'Thạch', price: 6000 },
      { id: 'pudding', name: 'Pudding', price: 10000 },
      { id: 'cream', name: 'Kem tươi', price: 12000 }
    ]
  }
];

// Mock menu items
export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Cà phê đen',
    description: 'Cà phê đen truyền thống, đậm đà hương vị',
    price: 25000,
    category: 'Cà phê',
    image: '☕',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[2]]
  },
  {
    id: '2',
    name: 'Cà phê sữa',
    description: 'Cà phê đen pha với sữa đặc ngọt ngào',
    price: 30000,
    category: 'Cà phê',
    image: '🥛',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[1], mockModifiers[2]]
  },
  {
    id: '3',
    name: 'Cappuccino',
    description: 'Cà phê espresso với sữa nóng và bọt sữa mịn',
    price: 45000,
    category: 'Cà phê',
    image: '☕',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[1], mockModifiers[2]]
  },
  {
    id: '4',
    name: 'Latte',
    description: 'Espresso với nhiều sữa nóng và một lớp bọt sữa mỏng',
    price: 50000,
    category: 'Cà phê',
    image: '🥛',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[1], mockModifiers[2]]
  },
  {
    id: '5',
    name: 'Trà sữa truyền thống',
    description: 'Trà đen pha với sữa và đường, có thể thêm topping',
    price: 35000,
    category: 'Trà sữa',
    image: '🧋',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[2], mockModifiers[3]]
  },
  {
    id: '6',
    name: 'Trà sữa matcha',
    description: 'Trà xanh matcha Nhật Bản với sữa tươi',
    price: 42000,
    category: 'Trà sữa',
    image: '🍵',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[1], mockModifiers[2], mockModifiers[3]]
  },
  {
    id: '7',
    name: 'Trà sữa taro',
    description: 'Trà sữa vị khoai môn tím thơm ngon',
    price: 40000,
    category: 'Trà sữa',
    image: '🟣',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[2], mockModifiers[3]]
  },
  {
    id: '8',
    name: 'Sinh tố bơ',
    description: 'Sinh tố bơ tươi mát, bổ dưỡng',
    price: 38000,
    category: 'Sinh tố',
    image: '🥑',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[2]]
  },
  {
    id: '9',
    name: 'Sinh tố xoài',
    description: 'Sinh tố xoài ngọt lịm, thơm nức',
    price: 35000,
    category: 'Sinh tố',
    image: '🥭',
    available: true,
    modifiers: [mockModifiers[0], mockModifiers[2]]
  },
  {
    id: '10',
    name: 'Bánh mì thịt nướng',
    description: 'Bánh mì giòn với thịt nướng thơm lừng',
    price: 25000,
    category: 'Đồ ăn',
    image: '🥖',
    available: true,
    modifiers: []
  },
  {
    id: '11',
    name: 'Bánh croissant',
    description: 'Bánh croissant bơ thơm, giòn rụm',
    price: 20000,
    category: 'Đồ ăn',
    image: '🥐',
    available: true,
    modifiers: []
  },
  {
    id: '12',
    name: 'Bánh tiramisu',
    description: 'Bánh tiramisu Ý ngọt ngào với cà phê',
    price: 55000,
    category: 'Tráng miệng',
    image: '🍰',
    available: true,
    modifiers: []
  }
];

// Mock tables
export const mockTables: Table[] = [
  { id: '1', number: 'A1', zone: 'Khu A', capacity: 2, status: 'available' },
  { id: '2', number: 'A2', zone: 'Khu A', capacity: 4, status: 'occupied', currentOrder: 'order-1' },
  { id: '3', number: 'A3', zone: 'Khu A', capacity: 2, status: 'available' },
  { id: '4', number: 'A4', zone: 'Khu A', capacity: 6, status: 'reserved' },
  { id: '5', number: 'B1', zone: 'Khu B', capacity: 2, status: 'occupied', currentOrder: 'order-2' },
  { id: '6', number: 'B2', zone: 'Khu B', capacity: 4, status: 'available' },
  { id: '7', number: 'B3', zone: 'Khu B', capacity: 2, status: 'cleaning' },
  { id: '8', number: 'B4', zone: 'Khu B', capacity: 8, status: 'available' },
  { id: '9', number: 'C1', zone: 'Khu C (VIP)', capacity: 4, status: 'available' },
  { id: '10', number: 'C2', zone: 'Khu C (VIP)', capacity: 6, status: 'reserved' }
];

// Mock orders
export const mockOrders: Order[] = [
  {
    id: 'order-1',
    tableId: '2',
    type: 'dine-in',
    status: 'preparing',
    items: [
      {
        id: 'item-1',
        menuItemId: '2',
        menuItem: mockMenuItems[1],
        quantity: 2,
        modifiers: [
          { modifierId: 'size', optionId: 'medium', name: 'Vừa (M)', price: 5000 }
        ],
        price: 70000,
        status: 'preparing'
      },
      {
        id: 'item-2',
        menuItemId: '5',
        menuItem: mockMenuItems[4],
        quantity: 1,
        modifiers: [
          { modifierId: 'size', optionId: 'large', name: 'Lớn (L)', price: 10000 },
          { modifierId: 'topping', optionId: 'pearl', name: 'Trân châu', price: 8000 }
        ],
        price: 53000,
        status: 'preparing'
      }
    ],
    total: 123000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    waiterId: '3'
  },
  {
    id: 'order-2',
    tableId: '5',
    type: 'dine-in',
    status: 'confirmed',
    items: [
      {
        id: 'item-3',
        menuItemId: '3',
        menuItem: mockMenuItems[2],
        quantity: 1,
        modifiers: [
          { modifierId: 'size', optionId: 'large', name: 'Lớn (L)', price: 10000 }
        ],
        price: 55000,
        status: 'pending'
      }
    ],
    total: 55000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    waiterId: '3'
  }
];

// Mock kitchen tickets
export const mockKitchenTickets: KitchenTicket[] = [
  {
    id: 'ticket-1',
    orderId: 'order-1',
    tableNumber: 'A2',
    items: mockOrders[0].items,
    status: 'preparing',
    createdAt: new Date().toISOString(),
    estimatedTime: 15,
    priority: 'normal'
  },
  {
    id: 'ticket-2',
    orderId: 'order-2',
    tableNumber: 'B1',
    items: mockOrders[1].items,
    status: 'pending',
    createdAt: new Date().toISOString(),
    estimatedTime: 10,
    priority: 'high'
  }
];