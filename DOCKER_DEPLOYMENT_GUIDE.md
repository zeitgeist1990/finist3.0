# 🚀 Полное руководство по развертыванию ИИ-ассистента Финист в Docker на Windows

## 📋 Содержание

1. [Системные требования](#системные-требования)
2. [Установка Docker Desktop](#установка-docker-desktop)
3. [Настройка WSL 2](#настройка-wsl-2)
4. [Подготовка проекта](#подготовка-проекта)
5. [Развертывание приложения](#развертывание-приложения)
6. [Проверка работы](#проверка-работы)
7. [Управление контейнером](#управление-контейнером)
8. [Обновление приложения](#обновление-приложения)
9. [Решение проблем](#решение-проблем)
10. [Резервное копирование](#резервное-копирование)

---

## 🖥️ Системные требования

### Минимальные требования
- **ОС**: Windows 10 64-bit: Pro, Enterprise, или Education (Build 19041 или выше)
- **ОС**: Windows 11 64-bit: Home, Pro, Enterprise, или Education
- **RAM**: 8 GB (рекомендуется 16 GB)
- **CPU**: 4 ядра (рекомендуется 8 ядер)
- **Диск**: 20 GB свободного места (SSD рекомендуется)
- **Интернет**: Стабильное подключение для скачивания моделей

### Рекомендуемые требования
- **RAM**: 16 GB или более
- **CPU**: 8 ядер или более
- **Диск**: 50 GB свободного места на SSD
- **Интернет**: Высокоскоростное подключение

---

## 🐳 Установка Docker Desktop

### Шаг 1: Проверка совместимости системы

1. **Проверьте версию Windows**:
   ```powershell
   # Нажмите Win + R, введите winver и нажмите Enter
   # Или в PowerShell:
   systeminfo | findstr /B /C:"OS Name" /C:"OS Version"
   ```

2. **Включите виртуализацию в BIOS**:
   - Перезагрузите компьютер и войдите в BIOS
   - Найдите настройки виртуализации (VT-x/AMD-V)
   - Включите виртуализацию
   - Сохраните изменения и перезагрузитесь

3. **Проверьте включена ли виртуализация в Windows**:
   ```powershell
   # Откройте PowerShell от имени администратора
   systeminfo | findstr -i "Virtualization Enabled"
   # Должно показать: Virtualization Enabled In Firmware: Yes
   ```

### Шаг 2: Установка Docker Desktop

1. **Скачайте Docker Desktop**:
   - Перейдите на [официальный сайт Docker](https://www.docker.com/products/docker-desktop/)
   - Нажмите "Download for Windows"
   - Выберите версию Windows

2. **Запустите установщик**:
   - Запустите `Docker Desktop Installer.exe`
   - Следуйте инструкциям мастера установки
   - Выберите "Use WSL 2 instead of Hyper-V" (рекомендуется)

3. **Завершение установки**:
   - Перезагрузите компьютер по запросу
   - Запустите Docker Desktop после установки
   - Дождитесь полной инициализации (значок Docker в системном трее)

### Шаг 3: Проверка установки

1. **Проверьте версию Docker**:
   ```powershell
   docker --version
   docker-compose --version
   ```

2. **Проверьте работу Docker**:
   ```powershell
   docker run hello-world
   ```

3. **Проверьте Docker Desktop**:
   - Откройте Docker Desktop
   - Убедитесь, что статус "Docker Desktop is running"
   - Проверьте настройки (Settings → Resources)

---

## ⚙️ Настройка WSL 2

### Шаг 1: Включение WSL 2

1. **Откройте PowerShell от имени администратора** и выполните:
   ```powershell
   # Включение WSL
   wsl --install

   # Включение компонентов Windows
   dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
   dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
   ```

2. **Перезагрузите компьютер**

3. **Установите WSL 2 как версию по умолчанию**:
   ```powershell
   wsl --set-default-version 2
   ```

4. **Проверьте установку WSL**:
   ```powershell
   wsl --list --verbose
   ```

### Шаг 2: Настройка Docker Desktop для WSL 2

1. **Откройте настройки Docker Desktop**:
   - Правый клик на значке Docker в системном трее → Settings
   - Перейдите в раздел "General"
   - Убедитесь, что "Use the WSL 2 based engine" включен

2. **Настройте ресурсы**:
   - Перейдите в "Resources" → "Advanced"
   - Установите количество CPU (минимум 4)
   - Установите количество RAM (минимум 8GB)
   - Установите размер диска (минимум 64GB)
   - Нажмите "Apply & Restart"

3. **Настройте интеграцию WSL**:
   - Перейдите в "Resources" → "WSL Integration"
   - Включите интеграцию с вашей WSL дистрибуцией
   - Нажмите "Apply & Restart"

---

## 📁 Подготовка проекта

### Шаг 1: Клонирование проекта

1. **Откройте PowerShell или Command Prompt**:
   ```powershell
   # Создайте директорию для проекта
   mkdir C:\Projects\finist-ai-assistant
   cd C:\Projects\finist-ai-assistant

   # Клонируйте репозиторий (замените URL на ваш)
   git clone <URL-вашего-репозитория> .
   ```

2. **Проверьте структуру проекта**:
   ```powershell
   # Должны быть видны следующие файлы:
   dir
   ```
   Ожидаемые файлы:
   - `Dockerfile`
   - `docker-compose.yml`
   - `package.json`
   - `scripts/`
   - `src/`

### Шаг 2: Проверка конфигурации

1. **Проверьте Dockerfile**:
   ```powershell
   type Dockerfile
   ```

2. **Проверьте docker-compose.yml**:
   ```powershell
   type docker-compose.yml
   ```

3. **Проверьте скрипты**:
   ```powershell
   dir scripts
   # Должны быть: download-models.js, start.sh
   ```

---

## 🚀 Развертывание приложения

### Шаг 1: Первый запуск (сборка и скачивание моделей)

1. **Откройте PowerShell в директории проекта**:
   ```powershell
   cd C:\Projects\finist-ai-assistant
   ```

2. **Соберите и запустите контейнер**:
   ```powershell
   # Первый запуск - сборка образа и скачивание моделей
   docker-compose up --build
   ```

3. **Наблюдайте за процессом**:
   ```
   # Вы увидите примерно такой вывод:
   [+] Building 0.1s (11/11) FINISHED
   [+] Running 1/1
   ✔ Container finist-ai-assistant  Created
   ✔ Container finist-ai-assistant  Started
   
   🚀 Запуск ИИ-ассистента Финист
   ================================
   📥 Модели не найдены, начинаю скачивание...
   🤖 Скрипт скачивания ИИ-моделей для Финист
   =====================================
   🚀 Начинаю скачивание ИИ-моделей...
   📁 Директория для моделей: /app/models
   
   📋 Обработка модели: T-one-ASR
   📝 Описание: T-one Streaming CTC-based ASR pipeline for Russian
   📏 Размер: 1.2GB
   📥 Начинаю скачивание модели: T-one-ASR
   ⏳ Прогресс: 15.2% (183MB / 1200MB)
   ```

4. **Дождитесь завершения**:
   - Процесс может занять **25-45 минут** в зависимости от скорости интернета
   - Вы увидите прогресс скачивания каждой модели
   - После завершения запустится веб-приложение

### Шаг 2: Запуск в фоновом режиме

1. **Остановите текущий процесс** (Ctrl+C)

2. **Запустите в фоновом режиме**:
   ```powershell
   docker-compose up -d
   ```

3. **Проверьте статус**:
   ```powershell
   docker-compose ps
   ```

### Шаг 3: Проверка доступности

1. **Проверьте веб-интерфейс**:
   - Откройте браузер
   - Перейдите по адресу: http://localhost:3000
   - Вы должны увидеть интерфейс ИИ-ассистента Финист

2. **Проверьте API**:
   ```powershell
   curl http://localhost:3000/api/health
   ```

3. **Проверьте логи**:
   ```powershell
   docker-compose logs finist-app
   ```

---

## ✅ Проверка работы

### Шаг 1: Проверка веб-интерфейса

1. **Откройте браузер** и перейдите на http://localhost:3000

2. **Проверьте основные элементы**:
   - ✅ Белая шапка с логотипом Финиста
   - ✅ Навигационные вкладки: Обзор, Возможности, Голосовой ассистент, Сценарии, Аналитика
   - ✅ Все функции отображаются корректно

3. **Протестируйте интерактивные элементы**:
   - ✅ Переключение между вкладками
   - ✅ Кнопка "Начать демонстрацию"
   - ✅ Запуск сценариев

### Шаг 2: Проверка ИИ-моделей

1. **Проверьте наличие моделей**:
   ```powershell
   docker-compose exec finist-app ls -la /app/models/
   ```

2. **Проверьте конфигурацию**:
   ```powershell
   docker-compose exec finist-app cat /app/models/models-config.json
   ```

3. **Проверьте размер моделей**:
   ```powershell
   docker-compose exec finist-app du -sh /app/models/*
   ```

4. **Проверьте состав моделей**:
   
   | Модель | Размер | Описание | Точность |
   |--------|--------|----------|----------|
   | **T-one-ASR** | 1.2GB | Распознавание русской речи | 95% |
   | **Emotion Recognition** | 433MB | Распознавание эмоций | 89-94% |
   | **RuBERT** | 433MB | Классификация вызовов | 92% |
   | **RuBERT Large** | 1.34GB | Распознавание адресов | 91% |
   | **Общий размер** | **~3.4GB** | Все модели | - |

### Шаг 3: Проверка функциональности

1. **Протестируйте голосовой ассистент**:
   - Нажмите "Начать демонстрацию"
   - Проверьте отображение прогресса
   - Убедитесь, что отображаются распознанные данные
   - Проверьте определение эмоций и уверенности

2. **Протестируйте сценарии**:
   - Перейдите на вкладку "Сценарии"
   - Запустите разные сценарии
   - Проверьте отображение адресов, типов вызовов и эмоций
   - Убедитесь, что эмоции соответствуют типу вызова

---

## 🎮 Управление контейнером

### Основные команды

```powershell
# Просмотр статуса контейнеров
docker-compose ps

# Просмотр логов в реальном времени
docker-compose logs -f finist-app

# Просмотр последних 100 строк логов
docker-compose logs --tail=100 finist-app

# Остановка контейнера
docker-compose down

# Перезапуск контейнера
docker-compose restart

# Перезапуск с пересборкой
docker-compose up -d --build

# Вход в контейнер
docker-compose exec finist-app sh
```

### Управление ресурсами

1. **Проверка использования ресурсов**:
   ```powershell
   docker stats finist-app
   ```

2. **Проверка информации о контейнере**:
   ```powershell
   docker inspect finist-ai-assistant
   ```

3. **Проверка volumes**:
   ```powershell
   docker volume ls
   docker volume inspect finist-finist-models
   ```

---

## 🔄 Обновление приложения

### Обновление кода

1. **Остановите контейнер**:
   ```powershell
   docker-compose down
   ```

2. **Получите обновления**:
   ```powershell
   git pull origin main
   ```

3. **Пересоберите и запустите**:
   ```powershell
   docker-compose up -d --build
   ```

### Обновление моделей

1. **Удалите старые модели**:
   ```powershell
   docker-compose down
   docker volume rm finist-finist-models
   ```

2. **Запустите повторно** (модели скачаются автоматически):
   ```powershell
   docker-compose up -d --build
   ```

### Обновление Docker

1. **Проверьте текущую версию**:
   ```powershell
   docker --version
   docker-compose --version
   ```

2. **Обновите Docker Desktop** через интерфейс приложения**

3. **Проверьте работу после обновления**:
   ```powershell
   docker run hello-world
   ```

---

## 🚨 Решение проблем

### Проблема: Docker Desktop не запускается

**Симптомы**:
- Docker Desktop не открывается
- Ошибка "Docker Desktop stopped"

**Решение**:
```powershell
# Перезапустите Docker Desktop службы
net stop com.docker.service
net start com.docker.service

# Или перезагрузите компьютер
```

**Дополнительные шаги**:
1. Откройте Task Manager и завершите все Docker процессы
2. Перезапустите Docker Desktop
3. Проверьте настройки виртуализации в BIOS

### Проблема: Недостаточно памяти

**Симптомы**:
- Контейнер работает медленно
- Ошибки OutOfMemory
- Docker Desktop показывает предупреждения

**Решение**:
1. **Увеличьте память в Docker Desktop**:
   - Settings → Resources → Advanced
   - Увеличьте Memory до 8GB или более
   - Нажмите Apply & Restart

2. **Закройте ненужные приложения**
3. **Добавьте swap файл в Windows**:
   ```powershell
   # В PowerShell от имени администратора
   systeminfo | findstr /C:"Total Physical Memory"
   ```

### Проблема: Порт 3000 занят

**Симптомы**:
- Ошибка "port is already allocated"
- Контейнер не запускается

**Решение**:
```powershell
# Найдите процесс, использующий порт 3000
netstat -ano | findstr :3000

# Завершите процесс (замените PID на реальный ID)
taskkill /PID <PID> /F

# Или измените порт в docker-compose.yml
```

### Проблема: Модели не скачиваются

**Симптомы**:
- Процесс скачивания зависает
- Ошибки сети
- Модели скачиваются очень медленно

**Решение**:
```powershell
# Проверьте интернет-соединение
ping google.com

# Проверьте логи
docker-compose logs finist-app

# Попробуйте скачать модели вручную
docker-compose exec finist-app node scripts/download-models.js

# Перезапустите скачивание
docker-compose down
docker volume rm finist-finist-models
docker-compose up -d --build
```

### Проблема: Контейнер постоянно перезапускается

**Симптомы**:
- Статус контейнера "restarting"
- Приложение недоступно

**Решение**:
```powershell
# Проверьте логи
docker-compose logs finist-app

# Проверьте конфигурацию
docker-compose config

# Попробуйте запустить в интерактивном режиме
docker-compose run --rm finist-app sh
```

### Проблема: WSL 2 не работает

**Симптомы**:
- Ошибки WSL 2
- Docker не может использовать WSL 2

**Решение**:
```powershell
# Переустановите WSL
wsl --unregister docker-desktop
wsl --shutdown

# Переустановите WSL 2
wsl --install

# Проверьте версию WSL
wsl --list --verbose
```

---

## 💾 Резервное копирование

### Резервное копирование моделей

```powershell
# Создайте резервную копию моделей
docker run --rm -v finist-finist-models:/models -v %CD%\backup:/backup alpine tar czf /backup/models-backup-$(date +%Y%m%d).tar.gz -C /models .

# Восстановление моделей
docker run --rm -v finist-finist-models:/models -v %CD%\backup:/backup alpine tar xzf /backup/models-backup-YYYYMMDD.tar.gz -C /models
```

### Резервное копирование данных

```powershell
# Создайте резервную копию базы данных
docker run --rm -v finist-finist-database:/db -v %CD%\backup:/backup alpine tar czf /backup/db-backup-$(date +%Y%m%d).tar.gz -C /db .

# Восстановление базы данных
docker run --rm -v finist-finist-database:/db -v %CD%\backup:/backup alpine tar xzf /backup/db-backup-YYYYMMDD.tar.gz -C /db
```

### Полное резервное копирование

```powershell
# Создайте директорию для бэкапов
mkdir backup

# Экспорт конфигурации
docker-compose config > backup/docker-compose-config-$(date +%Y%m%d).yml

# Копирование важных файлов
copy Dockerfile backup\
copy docker-compose.yml backup\
copy package.json backup\

# Создание резервной копии volumes
docker run --rm -v finist-finist-models:/source -v %CD%\backup\models:/backup alpine cp -a /source/. /backup/
docker run --rm -v finist-finist-database:/source -v %CD%\backup\database:/backup alpine cp -a /source/. /backup/
```

---

## 📞 Техническая поддержка

### Полезные команды

```powershell
# Полная диагностика Docker
docker system info
docker system df

# Проверка сети
docker network ls
docker network inspect finist_finist-network

# Очистка системы
docker system prune -a
docker volume prune
```

### Логи для диагностики

```powershell
# Все логи системы
docker-compose logs

# Логи конкретного сервиса
docker-compose logs finist-app

# Логи с временными метками
docker-compose logs -t finist-app

# Логи за последние 10 минут
docker-compose logs --since 10m finist-app
```

### Где искать помощь

1. **Официальная документация**:
   - [Docker Desktop Documentation](https://docs.docker.com/desktop/windows/)
   - [Docker Compose Documentation](https://docs.docker.com/compose/)

2. **Логи и диагностика**:
   ```powershell
   docker-compose logs > debug.log
   docker system info > system-info.log
   ```

3. **Сообщество**:
   - [Docker Forums](https://forums.docker.com/)
   - [Stack Overflow](https://stackoverflow.com/questions/tagged/docker)

---

## 🎉 Готово!

Поздравляю! Вы успешно развернули ИИ-ассистента Финист в Docker на Windows. Теперь вы можете:

- ✅ Использовать веб-интерфейс по адресу http://localhost:3000
- ✅ Тестировать все функции ИИ-ассистента
- ✅ Управлять контейнером с помощью предоставленных команд
- ✅ Обновлять приложение и модели при необходимости

### Следующие шаги:

1. **Изучите интерфейс** - откройте все вкладки и функции
2. **Протестируйте сценарии** - запустите разные демонстрации
3. **Настройте мониторинг** - следите за логами и ресурсами
4. **Создайте резервные копии** - сохраните важные данные

---

**🚀 Ваш ИИ-ассистент Финист готов к работе!**