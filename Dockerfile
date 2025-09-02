# Используем официальный образ Node.js
FROM node:18-alpine AS base

# Устанавливаем рабочую директорию
WORKDIR /app

# Устанавливаем системные зависимости
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    git \
    wget \
    curl

# Копируем файлы package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --only=production

# Копируем остальные файлы проекта
COPY . .

# Собираем Next.js приложение
RUN npm run build

# Создаем директорию для моделей
RUN mkdir -p /app/models

# Создаем скрипт для скачивания моделей
COPY scripts/download-models.js /app/scripts/download-models.js

# Делаем скрипт исполняемым
RUN chmod +x /app/scripts/download-models.js

# Устанавливаем дополнительные зависимости для работы с моделями
RUN npm install axios fs-extra

# Экспонируем порт
EXPOSE 3000

# Создаем скрипт запуска
COPY scripts/start.sh /app/scripts/start.sh
RUN chmod +x /app/scripts/start.sh

# Устанавливаем переменные окружения
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Запускаем приложение
CMD ["/app/scripts/start.sh"]