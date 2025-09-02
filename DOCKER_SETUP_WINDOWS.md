# Инструкция по запуску ИИ-ассистента Финист на Windows с Docker

## 📋 Требования

1. **Docker Desktop для Windows** - [Скачать](https://www.docker.com/products/docker-desktop/)
2. **Windows 10/11 Pro/Enterprise или Home** (с WSL 2)
3. **Минимум 8GB оперативной памяти**
4. **Минимум 10GB свободного места на диске** (для моделей и контейнера)

## 🚀 Быстрый старт

### 1. Установка Docker Desktop

1. Скачайте Docker Desktop с официального сайта
2. Запустите установщик и следуйте инструкциям
3. После установки запустите Docker Desktop
4. Убедитесь, что Docker запущен (значок Docker в системном трее)

### 2. Клонирование проекта

Откройте PowerShell или Command Prompt и выполните:

```bash
# Клонируйте репозиторий
git clone <URL-вашего-репозитория>
cd finist-ai-assistant

# Или если у вас уже есть проект, перейдите в его директорию
cd path/to/your/project
```

### 3. Запуск приложения

```bash
# Соберите и запустите контейнер
docker-compose up --build

# Или запустите в фоновом режиме
docker-compose up -d --build
```

### 4. Доступ к приложению

После успешного запуска приложение будет доступно по адресу:
- **Веб-интерфейс**: http://localhost:3000
- **Socket.IO сервер**: ws://localhost:3000/api/socketio

## 📝 Полное руководство

### Шаг 1: Проверка Docker

Откройте PowerShell и выполните:

```bash
# Проверьте версию Docker
docker --version
docker-compose --version

# Проверьте, что Docker запущен
docker ps
```

### Шаг 2: Подготовка проекта

```bash
# Перейдите в директорию проекта
cd path/to/finist-ai-assistant

# Проверьте наличие необходимых файлов
dir
```

Убедитесь, что в директории есть файлы:
- `Dockerfile`
- `docker-compose.yml`
- `package.json`
- `scripts/download-models.js`
- `scripts/start.sh`

### Шаг 3: Сборка образа

```bash
# Соберите Docker образ
docker build -t finist-ai-assistant .

# Или используйте docker-compose
docker-compose build
```

### Шаг 4: Первый запуск

```bash
# Запустите контейнер (первый запуск будет скачивать модели)
docker-compose up

# Наблюдайте за процессом скачивания моделей
```

Процесс первого запуска может занять 25-45 минут в зависимости от скорости интернета, так как будут скачиваться ИИ-модели, включая T-one Streaming CTC-based ASR pipeline для русского языка и модель распознавания эмоций.

### Шаг 5: Проверка работы

```bash
# Проверьте статус контейнера
docker-compose ps

# Посмотрите логи контейнера
docker-compose logs -f finist-app

# Проверьте, что приложение доступно
curl http://localhost:3000
```

## 🔧 Управление контейнером

### Запуск и остановка

```bash
# Запуск в фоновом режиме
docker-compose up -d

# Остановка
docker-compose down

# Перезапуск
docker-compose restart

# Просмотр логов
docker-compose logs -f finist-app

# Вход в контейнер
docker-compose exec finist-app sh
```

### Обновление приложения

```bash
# Остановите контейнер
docker-compose down

# Соберите новый образ
docker-compose build --no-cache

# Запустите обновленный контейнер
docker-compose up -d
```

## 📂 Структура проекта в контейнере

```
/app/
├── .next/                 # Скомпилированное Next.js приложение
├── models/                # Скачанные ИИ-модели
│   ├── T-one-ASR/         # T-one Streaming CTC-based ASR pipeline for Russian
│   ├── emotion-recognition/ # Модель распознавания эмоций
│   ├── nlp-ru-classification/ # Модель классификации
│   └── address-parser/    # Модель распознавания адресов
├── db/                    # Файлы базы данных
├── scripts/               # Скрипты
│   ├── download-models.js # Скрипт скачивания моделей
│   └── start.sh          # Скрипт запуска
├── server.ts              # Сервер приложения
└── models-config.json     # Конфигурация моделей
```

## 🚨 Возможные проблемы и решения

### 1. Проблемы с Docker Desktop

**Симптом**: Docker не запускается или работает медленно

**Решение**:
- Убедитесь, что включен WSL 2
- Проверьте, что виртуализация включена в BIOS
- Перезапустите Docker Desktop
- Обновите Docker Desktop до последней версии

### 2. Ошибка сборки образа

**Симптом**: Ошибка при выполнении `docker-compose build`

**Решение**:
```bash
# Очистите кэш Docker
docker system prune -a

# Соберите образ заново
docker-compose build --no-cache
```

### 3. Проблемы с скачиванием моделей

**Симптом**: Модели не скачиваются или скачиваются медленно

**Решение**:
- Проверьте подключение к интернету
- Увеличьте таймаут в Docker Desktop
- Проверьте логи: `docker-compose logs finist-app`

### 4. Порт уже занят

**Симптом**: Ошибка "port is already allocated"

**Решение**:
```bash
# Найдите процесс, использующий порт 3000
netstat -ano | findstr :3000

# Завершите процесс или измените порт в docker-compose.yml
```

### 5. Недостаточно памяти

**Симптом**: Контейнер работает медленно или падает

**Решение**:
- Увеличьте память Docker Desktop (настройки → Resources → Memory)
- Закройте ненужные приложения
- Используйте swap файл

## 📊 Мониторинг и отладка

### Просмотр логов

```bash
# Все логи
docker-compose logs

# Логи конкретного сервиса
docker-compose logs finist-app

# Логи в реальном времени
docker-compose logs -f finist-app

# Логи за последние 100 строк
docker-compose logs --tail=100 finist-app
```

### Проверка ресурсов

```bash
# Использование ресурсов контейнера
docker stats finist-app

# Информация о контейнере
docker inspect finist-ai-assistant
```

## 🔄 Работа с моделями

### Ручное скачивание моделей

```bash
# Войдите в контейнер
docker-compose exec finist-app sh

# Запустите скачивание моделей вручную
node scripts/download-models.js

# Проверьте конфигурацию моделей
cat models/models-config.json
```

### Обновление моделей

```bash
# Удалите старые модели
docker-compose down
docker volume rm finist-finist-models

# Запустите контейнер заново (модели скачаются автоматически)
docker-compose up -d
```

## 🌐 Доступ к приложению

После успешного запуска:

1. Откройте браузер и перейдите по адресу: http://localhost:3000
2. Вы увидите интерфейс ИИ-ассистента Финист
3. Все функции будут доступны, включая:
   - Распознавание речи с использованием T-one Streaming CTC-based ASR
   - Распознавание эмоций звонящего
   - Классификацию вызовов
   - Распознавание адресов
   - Детерминированный диалог

## 📞 Поддержка

Если у вас возникли проблемы:

1. Проверьте логи: `docker-compose logs`
2. Убедитесь, что Docker Desktop запущен
3. Проверьте доступность порта 3000
4. Перезапустите Docker Desktop
5. Обратитесь к документации проекта

---

**Готово!** 🎉 Теперь вы можете тестировать ИИ-ассистента Финист на вашем Windows компьютере.