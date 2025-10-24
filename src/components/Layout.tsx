import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Coffee, LogOut, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const { user, logout } = useAuth();

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-500';
      case 'cashier': return 'bg-green-500';
      case 'waiter': return 'bg-blue-500';
      case 'kitchen': return 'bg-red-500';
      case 'customer': return 'bg-primary-500';
      default: return 'bg-gray-500';
    }
  };

  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin': return 'Quản trị viên';
      case 'cashier': return 'Thu ngân';
      case 'waiter': return 'Phục vụ';
      case 'kitchen': return 'Bếp trưởng';
      case 'customer': return 'Khách hàng';
      default: return role;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Header */}
      <header className="bg-dark-800 border-b border-dark-700 shadow-lg">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo và tiêu đề */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Coffee className="h-8 w-8 text-primary-500" />
                <span className="text-xl font-bold text-white">Bacarap Coffee</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-gray-400">|</span>
                <span className="ml-4 text-lg font-medium text-white">{title}</span>
              </div>
            </div>

            {/* User info và logout */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full ${getRoleColor(user?.role || '')} flex items-center justify-center`}>
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-medium text-white">{user?.name}</div>
                  <div className="text-xs text-gray-400">{getRoleName(user?.role || '')}</div>
                </div>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-gray-300 hover:text-white transition-colors duration-200"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};

export default Layout;