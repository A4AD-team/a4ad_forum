# AGENTS.md - Development Guidelines for AI Agents

## Project Overview

- **Project Name**: A4AD Forum Mobile App
- **Framework**: Flutter 3.9+ / Dart 3.9+
- **Architecture**: Clean Architecture (domain/data/presentation layers)
- **State Management**: flutter_bloc
- **Dependency Injection**: get_it
- **HTTP Client**: dio

## Build / Lint / Test Commands

```bash
# Install dependencies
flutter pub get

# Run the app
flutter run

# Run all tests
flutter test

# Run a single test file
flutter test test/path/to/file_test.dart

# Run a specific test by name
flutter test --name "testName"

# Run tests with coverage
flutter test --coverage

# Analyze code for errors
flutter analyze

# Analyze with fix (auto-fix some issues)
flutter analyze --fix

# Build for Android (APK)
flutter build apk

# Build for iOS
flutter build ios

# Build for Web
flutter build web
```

## Code Style Guidelines

### General Principles

- Follow the [Dart Style Guide](https://dart.dev/guides/language/effective-dart)
- Keep lines under 80 characters when possible
- Use meaningful variable and function names
- Run `flutter analyze` before committing

### Imports

- Use package imports: `import 'package:flutter/material.dart';`
- Group imports in this order:
  1. Dart SDK imports
  2. Package imports (flutter, third-party)
  3. Relative imports (project files)
- Use `show` to import only what's needed: `import 'package:flutter/material.dart' show Scaffold, AppBar;`

### Formatting

- Use 2 spaces for indentation
- Use trailing commas for better formatting: `['a', 'b', 'c',]`
- Put opening brace on same line: `void main() {`
- Use `const` wherever possible

### Types

- Prefer `final` over `var` when value doesn't change
- Use `const` for compile-time constants
- Specify return types for functions
- Use type inference sparingly for complex types

### Naming Conventions

- **Classes/Enums**: PascalCase (`UserProfile`, `PostStatus`)
- **Functions/Variables**: camelCase (`getUserData`, `userName`)
- **Constants**: SCREAMING_SNAKE_CASE or camelCase depending on context
- **Files**: snake_case (`user_repository.dart`, `post_detail_screen.dart`)
- **Widgets**: end with widget type (`UserAvatarWidget`, `PostListTile`)

### Error Handling

- Use custom Failure classes in `lib/core/errors/`
- Handle errors with try-catch in async functions
- Return Either<Failure, Success> pattern for operations that can fail
- Display user-friendly error messages in UI

### Clean Architecture Structure

```
lib/
├── main.dart
├── core/
│   ├── constants/      # API constants, configuration
│   ├── di/            # Dependency injection (GetIt)
│   ├── errors/        # Failure classes, exceptions
│   └── theme/         # App themes (light/dark)
├── data/
│   ├── datasources/   # Remote data sources (Dio HTTP)
│   └── repositories/  # Repository implementations
├── domain/
│   ├── entities/      # Business entities (User, Post, Comment)
│   ├── repositories/  # Repository interfaces
│   └── usecases/      # Business logic use cases
└── presentation/
    ├── pages/         # App screens
    ├── providers/     # BLoC state management
    └── widgets/       # Reusable UI components
```

### BLoC Pattern

- Events are immutable classes extending equatable
- States are immutable classes extending equatable
- Use `emit()` only in `mapEventToState`
- Avoid business logic in BLoC constructors

### Testing

- Test files should be in `test/` directory
- Name test files: `xxx_test.dart`
- Use `flutter_test` package
- Group tests with `group()` and name with string literals

### Git Conventions

- Branch naming: `feature/feature-name`, `fix/bug-description`
- Commit message format:
  - `feat: add user profile page`
  - `fix: resolve login issue on iOS`
  - `docs: update installation instructions`
- Submit PRs to `develop` branch
- Update CHANGELOG.md for user-facing changes

### Dependencies

- Keep dependencies minimal
- Use version constraints in pubspec.yaml (e.g., `^1.0.0`)
- Run `flutter pub outdated` to check for updates
- Verify compatibility before upgrading
