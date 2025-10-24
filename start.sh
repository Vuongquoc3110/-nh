#!/bin/bash

echo "🚀 Khởi động Bacarap Coffee..."
echo "📦 Cài đặt dependencies..."

# Cài đặt dependencies nếu chưa có
if [ ! -d "node_modules" ]; then
    npm install
fi

echo "🔥 Khởi động development server..."
echo "🌐 Ứng dụng sẽ chạy tại: http://localhost:3000"
echo ""
echo "📋 Tài khoản demo:"
echo "  👨‍💼 Admin:     admin / admin123"
echo "  💰 Thu ngân:  cashier / cashier123"  
echo "  🍽️ Phục vụ:   waiter / waiter123"
echo "  👨‍🍳 Bếp:       kitchen / kitchen123"
echo "  👤 Khách:     customer / customer123"
echo ""

npm run dev