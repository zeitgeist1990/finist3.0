# 🐳 Docker ИИ-ассистент Финист

## Быстрый старт

### Требования
- Docker Desktop для Windows
- Минимум 8GB RAM
- Минимум 10GB свободного места

### Запуск

```bash
# Клонируйте проект
git clone <your-repo-url>
cd finist-ai-assistant

# Запустите контейнер (первый запуск скачает модели ~25-45 минут)
docker-compose up --build

# Или в фоновом режиме
docker-compose up -d --build
```

### Доступ к приложению
- 🌐 **Веб-интерфейс**: http://localhost:3000
- 🔌 **Socket.IO**: ws://localhost:3000/api/socketio

### Управление

```bash
# Просмотр логов
docker-compose logs -f

# Остановка
docker-compose down

# Перезапуск
docker-compose restart

# Очистка (удаляет модели и контейнеры)
docker-compose down -v
docker system prune -a
```

### Полная инструкция
Смотрите `DOCKER_SETUP_WINDOWS.md` для подробной инструкции.

## 📁 Структура Docker-контейнера

```
/app/
├── models/           # ИИ-модели (скачиваются при первом запуске)
├── .next/           # Скомпилированное приложение
├── scripts/         # Скрипты запуска и скачивания моделей
└── server.ts        # Основной сервер
```

## 🤖 ИИ-модели

При первом запуске автоматически скачиваются:
- **T-one Streaming CTC-based ASR** - распознавание русской речи (1.2GB)
- **Emotion Recognition** - распознавание эмоций в русской речи (433MB)
- **RuBERT** - классификация вызовов (433MB)  
- **RuBERT Large** - распознавание адресов (1.34GB)

## 🔧 Возможные проблемы

1. **Порт 3000 занят** - измените порт в `docker-compose.yml`
2. **Недостаточно памяти** - увеличьте память в настройках Docker Desktop
3. **Модели не скачиваются** - проверьте интернет-соединение

## 📞 Поддержка

- Проверьте логи: `docker-compose logs`
- Перезапустите Docker Desktop
- Смотрите полную инструкцию в `DOCKER_SETUP_WINDOWS.md`

---

**Готово к работе!** 🚀