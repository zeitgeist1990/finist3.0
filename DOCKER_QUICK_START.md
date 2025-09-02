# 🚀 Быстрый старт Docker для Windows

## 📋 Минимальные требования
- Windows 10/11 Pro/Enterprise/Home
- 8GB RAM (16GB рекомендуется)
- 20GB свободного места
- Docker Desktop

---

## ⚡ Быстрый старт (5 шагов)

### 1. Установка Docker Desktop
```powershell
# 1. Скачайте Docker Desktop: https://www.docker.com/products/docker-desktop
# 2. Запустите установщик
# 3. Выберите "Use WSL 2"
# 4. Перезагрузите компьютер
# 5. Запустите Docker Desktop
```

### 2. Проверка установки
```powershell
docker --version
docker run hello-world
```

### 3. Клонирование проекта
```powershell
git clone <your-repo-url>
cd finist-ai-assistant
```

### 4. Первый запуск (25-45 минут)
```powershell
# Сборка и запуск (скачивание моделей ~3.4GB)
docker-compose up --build
```

### 5. Запуск в фоновом режиме
```powershell
# Остановите (Ctrl+C) и запустите в фоне
docker-compose up -d
```

---

## 🌐 Доступ к приложению
- **Веб-интерфейс**: http://localhost:3000
- **Socket.IO**: ws://localhost:3000/api/socketio

---

## 🎮 Основные команды

### Управление
```powershell
# Статус
docker-compose ps

# Логи
docker-compose logs -f

# Остановка
docker-compose down

# Перезапуск
docker-compose restart

# Обновление
docker-compose up -d --build
```

### Диагностика
```powershell
# Ресурсы
docker stats

# Информация
docker inspect finist-ai-assistant

# Вход в контейнер
docker-compose exec finist-app sh
```

---

## 🚨 Частые проблемы

### Порт 3000 занят
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Недостаточно памяти
```powershell
# В Docker Desktop: Settings → Resources → Advanced
# Увеличьте Memory до 8GB+
```

### Модели не скачиваются
```powershell
# Перезапустите скачивание
docker-compose down
docker volume rm finist-finist-models
docker-compose up -d --build
```

---

## 📁 Структура проекта

```
finist-ai-assistant/
├── Dockerfile              # Конфигурация Docker образа
├── docker-compose.yml      # Управление контейнерами
├── scripts/                # Скрипты запуска
│   ├── download-models.js  # Скачивание ИИ-моделей
│   └── start.sh           # Скрипт запуска
├── src/                   # Исходный код приложения
└── models/                 # ИИ-модели (создаются при запуске)
```

---

## 🤖 ИИ-модели (автоскачивание)

| Модель | Размер | Описание |
|--------|--------|----------|
| T-one Streaming ASR | 1.2GB | Распознавание русской речи |
| Emotion Recognition | 433MB | Распознавание эмоций |
| RuBERT | 433MB | Классификация вызовов |
| RuBERT Large | 1.34GB | Распознавание адресов |

**Общий размер**: ~3.4GB

---

## 🔄 Обновление

### Кода
```powershell
git pull
docker-compose up -d --build
```

### Моделей
```powershell
docker-compose down
docker volume rm finist-finist-models
docker-compose up -d --build
```

---

## 💾 Резервное копирование

```powershell
# Модели
docker run --rm -v finist-finist-models:/models -v %CD%\backup:/backup alpine tar czf /backup/models-backup-$(date +%Y%m%d).tar.gz -C /models .

# База данных
docker run --rm -v finist-finist-database:/db -v %CD%\backup:/backup alpine tar czf /backup/db-backup-$(date +%Y%m%d).tar.gz -C /db .
```

---

## 📞 Поддержка

- **Логи**: `docker-compose logs`
- **Статус**: `docker-compose ps`
- **Полная инструкция**: `DOCKER_DEPLOYMENT_GUIDE.md`

---

**🎉 Готово! Приложение доступно по адресу: http://localhost:3000**