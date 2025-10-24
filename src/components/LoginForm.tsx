import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Coffee, User, Lock, LogIn } from 'lucide-react';

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = await login(username, password);
    if (!success) {
      setError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
  };

  const demoAccounts = [
    { username: 'admin', password: 'admin123', role: 'Quản trị viên', icon: '👨‍💼' },
    { username: 'cashier', password: 'cashier123', role: 'Thu ngân', icon: '💰' },
    { username: 'waiter', password: 'waiter123', role: 'Phục vụ', icon: '🍽️' },
    { username: 'kitchen', password: 'kitchen123', role: 'Bếp trưởng', icon: '👨‍🍳' },
    { username: 'customer', password: 'customer123', role: 'Khách hàng', icon: '👤' }
  ];

  const quickLogin = (user: typeof demoAccounts[0]) => {
    setUsername(user.username);
    setPassword(user.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Logo và tiêu đề */}
        <div className="text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Coffee className="h-12 w-12 text-primary-500" />
            <h1 className="text-4xl font-bold text-white">Bacarap</h1>
          </div>
          <h2 className="text-xl text-gray-300">Hệ thống quản lý cửa hàng cà phê</h2>
        </div>

        {/* Form đăng nhập */}
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                Tên đăng nhập
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input pl-10 w-full"
                  placeholder="Nhập tên đăng nhập"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-10 w-full"
                  placeholder="Nhập mật khẩu"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-2 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center space-x-2 py-3"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <LogIn className="h-5 w-5" />
                  <span>Đăng nhập</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Tài khoản demo */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 text-center">Tài khoản demo</h3>
          <div className="grid grid-cols-1 gap-2">
            {demoAccounts.map((account) => (
              <button
                key={account.username}
                onClick={() => quickLogin(account)}
                className="flex items-center space-x-3 p-3 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors duration-200 text-left"
              >
                <span className="text-2xl">{account.icon}</span>
                <div>
                  <div className="text-white font-medium">{account.role}</div>
                  <div className="text-gray-400 text-sm">{account.username} / {account.password}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;