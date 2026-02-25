# A4AD Forum Mobile App

> Cross-platform mobile application for the A4AD Forum platform

[![Flutter](https://img.shields.io/badge/Flutter-3.9+-02569B?style=flat-square&logo=flutter&logoColor=white)](https://flutter.dev/)
[![Dart](https://img.shields.io/badge/Dart-3.9+-0175C2?style=flat-square&logo=dart&logoColor=white)](https://dart.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## Overview

The A4AD Forum Mobile App is a cross-platform mobile application built with Flutter that connects to the [A4AD Forum Backend](https://github.com/A4AD-team/forum-backend). It provides users with a modern interface to participate in forum discussions, create posts, comment on threads, and receive notifications.

## Architecture

```mermaid
flowchart TB
    Mobile["Mobile App<br/>Flutter + Dart"]
    Gateway["API Gateway<br/>Go + Fiber"]
    
    Mobile -->|HTTP/REST| Gateway
    Gateway --> Auth["Auth Service<br/>Java + Spring"]
    Gateway --> Profile["Profile Service<br/>Go"]
    Gateway --> Post["Post Service<br/>Go"]
    Gateway --> Comment["Comment Service<br/>NestJS"]
    Gateway --> Notification["Notification Service<br/>NestJS"]
```

## Project Structure

```
forum-mobile-app/
├── pubspec.yaml                 # Flutter dependencies
├── assets/                     # Images and icons
│   ├── images/
│   └── icons/
└── lib/
    ├── main.dart               # Application entry point
    ├── core/
    │   ├── constants/           # API constants and configuration
    │   ├── di/                 # Dependency injection (GetIt)
    │   ├── errors/             # Error handling (Failures)
    │   └── theme/             # App themes (light/dark)
    ├── data/
    │   ├── datasources/        # Remote data sources (Dio HTTP)
    │   └── repositories/       # Repository implementations
    ├── domain/
    │   ├── entities/           # Business entities (User, Post, Comment)
    │   ├── repositories/       # Repository interfaces
    │   └── usecases/          # Business logic use cases
    └── presentation/
        ├── pages/              # App screens (Splash, Login, Home, PostDetail)
        ├── providers/          # State management (BLoC)
        └── widgets/            # Reusable UI components
```

## Technology Stack

| Category | Technology |
|----------|------------|
| Framework | Flutter 3.9+ |
| Language | Dart 3.9+ |
| State Management | flutter_bloc |
| Dependency Injection | get_it |
| HTTP Client | dio |
| Local Storage | shared_preferences |
| Image Caching | cached_network_image |
| Architecture | Clean Architecture |

## Features

- User authentication (login/register)
- View and create forum posts
- View post details with comments
- User profile management
- Pull-to-refresh
- Material Design 3 theming

## Backend Services

The mobile app communicates with the following backend services:

| Service | Port | Description |
|---------|------|-------------|
| API Gateway | 8080 | Entry point for all API requests |
| Auth Service | 8081 | User authentication, JWT tokens |
| Profile Service | 8082 | User profiles and avatars |
| Post Service | 8083 | Forum posts management |
| Comment Service | 8084 | Threaded comments |
| Notification Service | 8085 | Push notifications |

## Getting Started

### Prerequisites

- Flutter SDK 3.9 or higher
- Dart SDK 3.9 or higher
- Android SDK / Xcode (for iOS development)
- Backend services running (see [Backend README](../backend/README.md))

### Installation

```bash
# Navigate to the Flutter project directory
cd forum-mobile-app

# Get dependencies
flutter pub get

# Run the app
flutter run
```

### Building

```bash
# Build for Android
flutter build apk

# Build for iOS
flutter build ios

# Build for web
flutter build web
```

## API Integration

The app connects to the backend API Gateway at `http://10.0.2.2:8080` by default (Android emulator localhost).

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | User registration |
| POST | /auth/login | User login |
| GET | /api/v1/profile/{userId} | Get user profile |
| PUT | /api/v1/profile | Update user profile |
| GET | /api/v1/posts | List posts |
| POST | /api/v1/posts | Create post |
| GET | /api/v1/posts/{postId} | Get post details |
| DELETE | /api/v1/posts/{postId} | Delete post |

## License

MIT License — see [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>Built with ❤️ by A4AD Team</strong>
</p>
