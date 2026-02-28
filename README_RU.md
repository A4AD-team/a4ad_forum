# A4AD Forum Мобильное Приложение

> Кроссплатформенное мобильное приложение для платформы A4AD Forum

[![Flutter](https://img.shields.io/badge/Flutter-3.11-02569B?style=flat-square&logo=flutter&logoColor=white)](https://flutter.dev/)
[![Dart](https://img.shields.io/badge/Dart-3.11-0175C2?style=flat-square&logo=dart&logoColor=white)](https://dart.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## Обзор

A4AD Forum Мобильное Приложение — это кроссплатформенное мобильное приложение на Flutter, которое подключается к [A4AD Forum Backend](https://github.com/A4AD-team/forum-backend). Оно предоставляет пользователям современный интерфейс для участия в форумных дискуссиях, создания постов, комментирования тем и получения уведомлений.

## Архитектура

```mermaid
flowchart TB
    Mobile["Мобильное приложение<br/>Flutter + Dart"]
    Gateway["API Gateway<br/>Go + Fiber"]
    
    Mobile -->|HTTP/REST| Gateway
    Gateway --> Auth["Auth Service<br/>Java + Spring"]
    Gateway --> Profile["Profile Service<br/>Go"]
    Gateway --> Post["Post Service<br/>Go"]
    Gateway --> Comment["Comment Service<br/>NestJS"]
    Gateway --> Notification["Notification Service<br/>NestJS"]
```

## Структура Проекта

```
forum-mobile-app/
├── pubspec.yaml                 # Зависимости Flutter
├── assets/                     # Изображения и иконки
│   ├── images/
│   └── icons/
└── lib/
    ├── main.dart               # Точка входа в приложение
    ├── core/
    │   ├── constants/          # Константы API и конфигурация
    │   ├── di/                # Внедрение зависимостей (GetIt)
    │   ├── errors/            # Обработка ошибок (Failures)
    │   └── theme/             # Темы приложения (light/dark)
    ├── data/
    │   ├── datasources        # Удалённые источники данных (Dio HTTP)
    │   └── repositories       # Реализации репозиториев
    ├── domain/
    │   ├── entities           # Бизнес-сущности (User, Post, Comment)
    │   ├── repositories       # Интерфейсы репозиториев
    │   └── usecases          # Бизнес-логика (use cases)
    └── presentation/
        ├── pages              # Экраны приложения (Splash, Login, Home, PostDetail)
        ├── providers          # Управление состоянием (BLoC)
        └── widgets           # Переиспользуемые UI компоненты
```

## Технологический Стек

| Категория | Технология |
|-----------|-------------|
| Фреймворк | Flutter 3.9+ |
| Язык | Dart 3.9+ |
| Управление состоянием | flutter_bloc |
| Внедрение зависимостей | get_it |
| HTTP-клиент | dio |
| Локальное хранилище | shared_preferences |
| Кэширование изображений | cached_network_image |
| Архитектура | Clean Architecture |

## Функциональность

- Аутентификация пользователей (вход/регистрация)
- Просмотр и создание форумных постов
- Просмотр деталей поста с комментариями
- Управление профилем пользователя
- Pull-to-refresh
- Material Design 3 темизация

## Сервисы Backend

Мобильное приложение взаимодействует со следующими сервисами backend:

| Сервис | Порт | Описание |
|--------|------|----------|
| API Gateway | 8080 | Точка входа для всех API-запросов |
| Auth Service | 8081 | Аутентификация пользователей, JWT токены |
| Profile Service | 8082 | Профили пользователей и аватары |
| Post Service | 8083 | Управление форумными постами |
| Comment Service | 8084 | Вложенные комментарии |
| Notification Service | 8085 | Push-уведомления |

## Начало Работы

### Требования

- Flutter SDK 3.9 или выше
- Dart SDK 3.9 или выше
- Android SDK / Xcode (для разработки под iOS)
- Запущенные сервисы backend (см. [README Backend](../backend/README.md))

### Установка

```bash
# Перейдите в директорию Flutter проекта
cd forum-mobile-app

# Получите зависимости
flutter pub get

# Запустите приложение
flutter run
```

### Сборка

```bash
# Сборка для Android
flutter build apk

# Сборка для iOS
flutter build ios

# Сборка для web
flutter build web
```

## Интеграция с API

Приложение подключается к API Gateway backend по адресу `http://10.0.2.2:8080` по умолчанию (Android эмулятор localhost).

### API Эндпоинты

| Метод | Эндпоинт | Описание |
|-------|----------|----------|
| POST | /auth/register | Регистрация пользователя |
| POST | /auth/login | Вход пользователя |
| GET | /api/v1/profile/{userId} | Получение профиля пользователя |
| PUT | /api/v1/profile | Обновление профиля пользователя |
| GET | /api/v1/posts | Список постов |
| POST | /api/v1/posts | Создание поста |
| GET | /api/v1/posts/{postId} | Получение деталей поста |
| DELETE | /api/v1/posts/{postId} | Удаление поста |

## Лицензия

MIT License — подробности в файле [LICENSE](LICENSE).

---

<p align="center">
  <strong>Создано с ❤️ командой A4AD</strong>
</p>
