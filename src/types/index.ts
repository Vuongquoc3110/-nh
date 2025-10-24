// User roles
export type UserRole = 'admin' | 'cashier' | 'waiter' | 'kitchen' | 'customer';

// User interface
export interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  avatar?: string;
}

// Table management
export interface Table {
  id: string;
  number: string;
  zone: string;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved' | 'cleaning';
  currentOrder?: string;
}

// Menu items
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  available: boolean;
  modifiers?: Modifier[];
}

export interface Modifier {
  id: string;
  name: string;
  type: 'size' | 'topping' | 'extra';
  options: ModifierOption[];
}

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

// Orders
export interface Order {
  id: string;
  tableId?: string;
  type: 'dine-in' | 'takeaway';
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
  items: OrderItem[];
  total: number;
  createdAt: string;
  updatedAt: string;
  waiterId?: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  menuItem: MenuItem;
  quantity: number;
  modifiers: SelectedModifier[];
  price: number;
  notes?: string;
  status: 'pending' | 'preparing' | 'ready' | 'served';
}

export interface SelectedModifier {
  modifierId: string;
  optionId: string;
  name: string;
  price: number;
}

// Kitchen tickets
export interface KitchenTicket {
  id: string;
  orderId: string;
  tableNumber?: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready';
  createdAt: string;
  estimatedTime?: number;
  priority: 'low' | 'normal' | 'high';
}

// Invoices and payments
export interface Invoice {
  id: string;
  orderId: string;
  tableId?: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'transfer';
  status: 'pending' | 'paid' | 'cancelled';
  createdAt: string;
  paidAt?: string;
}

// Stock and inventory
export interface StockItem {
  id: string;
  name: string;
  unit: string;
  currentStock: number;
  minStock: number;
  cost: number;
}

export interface StockIssue {
  id: string;
  itemId: string;
  quantity: number;
  reason: string;
  createdAt: string;
}

// Reports
export interface SalesReport {
  date: string;
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  topSellingItems: {
    itemId: string;
    itemName: string;
    quantity: number;
    revenue: number;
  }[];
}

// Cart for customer interface
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  modifiers: SelectedModifier[];
  price: number;
  notes?: string;
}