import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { mockKitchenTickets } from '../utils/mockData';
import { 
  ChefHat, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Timer,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import { KitchenTicket } from '../types';

const KitchenDashboard: React.FC = () => {
  const [tickets, setTickets] = useState<KitchenTicket[]>(mockKitchenTickets);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Polling every 5 seconds for real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      // Simulate real-time updates from backend
      // In real app, this would fetch from API
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const updateTicketStatus = (ticketId: string, newStatus: KitchenTicket['status']) => {
    setTickets(tickets.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, status: newStatus }
        : ticket
    ));
  };

  const getTimeSinceCreated = (createdAt: string) => {
    const created = new Date(createdAt);
    const diffInMinutes = Math.floor((currentTime.getTime() - created.getTime()) / (1000 * 60));
    return diffInMinutes;
  };

  // Removed unused functions

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-500/10';
      case 'normal': return 'border-blue-500 bg-blue-500/10';
      case 'low': return 'border-gray-500 bg-gray-500/10';
      default: return 'border-gray-500 bg-gray-500/10';
    }
  };

  const pendingTickets = tickets.filter(t => t.status === 'pending');
  const preparingTickets = tickets.filter(t => t.status === 'preparing');
  const readyTickets = tickets.filter(t => t.status === 'ready');

  return (
    <Layout title="Bếp">
      <div className="p-6 space-y-6">
        {/* Kitchen Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Chờ pha chế</p>
                <p className="text-2xl font-bold text-yellow-500">{pendingTickets.length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Đang pha chế</p>
                <p className="text-2xl font-bold text-blue-500">{preparingTickets.length}</p>
              </div>
              <ChefHat className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Hoàn thành</p>
                <p className="text-2xl font-bold text-green-500">{readyTickets.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Thời gian TB</p>
                <p className="text-2xl font-bold text-primary-500">12 phút</p>
              </div>
              <Timer className="h-8 w-8 text-primary-500" />
            </div>
          </div>
        </div>

        {/* Kitchen Board */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Orders */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-yellow-500" />
              Chờ pha chế ({pendingTickets.length})
            </h3>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {pendingTickets.map((ticket) => (
                <div key={ticket.id} className={`rounded-lg border-2 p-4 ${getPriorityColor(ticket.priority)}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white text-lg">
                        {ticket.tableNumber || 'Mang đi'}
                      </span>
                      {ticket.priority === 'high' && (
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                    <span className="text-sm text-gray-400">
                      {getTimeSinceCreated(ticket.createdAt)} phút
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {ticket.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span className="text-white">
                          {item.quantity}x {item.menuItem.name}
                        </span>
                        {item.modifiers.length > 0 && (
                          <div className="text-xs text-gray-400">
                            {item.modifiers.map(m => m.name).join(', ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">
                      Dự kiến: {ticket.estimatedTime} phút
                    </span>
                    <button
                      onClick={() => updateTicketStatus(ticket.id, 'preparing')}
                      className="btn-primary text-sm px-3 py-1 flex items-center"
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Bắt đầu
                    </button>
                  </div>
                </div>
              ))}
              
              {pendingTickets.length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  <Clock className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Không có đơn nào chờ pha chế</p>
                </div>
              )}
            </div>
          </div>

          {/* Preparing Orders */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <ChefHat className="h-5 w-5 mr-2 text-blue-500" />
              Đang pha chế ({preparingTickets.length})
            </h3>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {preparingTickets.map((ticket) => (
                <div key={ticket.id} className="bg-blue-500/10 border-2 border-blue-500 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white text-lg">
                        {ticket.tableNumber || 'Mang đi'}
                      </span>
                      <div className="flex items-center space-x-1">
                        <div className="animate-pulse w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-blue-400 text-sm">Đang pha chế</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {getTimeSinceCreated(ticket.createdAt)} phút
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {ticket.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span className="text-white">
                          {item.quantity}x {item.menuItem.name}
                        </span>
                        {item.modifiers.length > 0 && (
                          <div className="text-xs text-gray-400">
                            {item.modifiers.map(m => m.name).join(', ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => updateTicketStatus(ticket.id, 'pending')}
                      className="btn-secondary text-sm px-3 py-1 flex items-center"
                    >
                      <Pause className="h-3 w-3 mr-1" />
                      Tạm dừng
                    </button>
                    <button
                      onClick={() => updateTicketStatus(ticket.id, 'ready')}
                      className="btn-primary text-sm px-3 py-1 flex items-center"
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Hoàn thành
                    </button>
                  </div>
                </div>
              ))}
              
              {preparingTickets.length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  <ChefHat className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Không có đơn nào đang pha chế</p>
                </div>
              )}
            </div>
          </div>

          {/* Ready Orders */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
              Hoàn thành ({readyTickets.length})
            </h3>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {readyTickets.map((ticket) => (
                <div key={ticket.id} className="bg-green-500/10 border-2 border-green-500 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white text-lg">
                        {ticket.tableNumber || 'Mang đi'}
                      </span>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </div>
                    <span className="text-sm text-gray-400">
                      {getTimeSinceCreated(ticket.createdAt)} phút
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {ticket.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span className="text-white">
                          {item.quantity}x {item.menuItem.name}
                        </span>
                        {item.modifiers.length > 0 && (
                          <div className="text-xs text-gray-400">
                            {item.modifiers.map(m => m.name).join(', ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-center">
                    <span className="text-green-400 font-medium">
                      ✓ Sẵn sàng phục vụ
                    </span>
                  </div>
                </div>
              ))}
              
              {readyTickets.length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  <CheckCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Chưa có đơn nào hoàn thành</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Kitchen Controls */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Điều khiển bếp</h3>
          <div className="flex space-x-4">
            <button className="btn-secondary flex items-center">
              <RotateCcw className="h-4 w-4 mr-2" />
              Làm mới
            </button>
            <button className="btn-primary flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Báo cáo sự cố
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default KitchenDashboard;