#!/bin/bash

set -e

echo "🚀 Запуск ИИ-ассистента Финист"
echo "================================"

# Проверяем, существуют ли модели
if [ ! -d "/app/models" ] || [ ! -f "/app/models/models-config.json" ]; then
    echo "📥 Модели не найдены, начинаю скачивание..."
    node /app/scripts/download-models.js
else
    echo "✅ Модели уже скачаны"
fi

# Проверяем базу данных
echo "🗄️  Инициализация базы данных..."
npx prisma generate
npx prisma db push

# Запускаем приложение
echo "🌐 Запуск веб-приложения..."
echo "📡 Приложение будет доступно по адресу: http://localhost:3000"
echo "🔌 Socket.IO сервер: ws://localhost:3000/api/socketio"
echo "================================"

# Запускаем Node.js приложение
exec node /app/server.ts