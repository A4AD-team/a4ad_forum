# Contributing to A4AD Forum

Thank you for your interest in contributing to the A4AD Forum mobile application!

## Getting Started

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/YOUR_USERNAME/forum-mobile-app.git`
3. **Create** a branch for your feature: `git checkout -b feature/your-feature-name`

## Development Setup

```bash
# Install Flutter dependencies
flutter pub get

# Run the app
flutter run

# Run tests
flutter test

# Analyze code
flutter analyze
```

## Code Style

- Follow the [Dart style guide](https://dart.dev/guides/language/effective-dart)
- Use `flutter analyze` before committing
- Keep lines under 80 characters when possible
- Use meaningful variable and function names

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass: `flutter test`
4. Ensure no analysis errors: `flutter analyze`
5. Update the CHANGELOG.md if applicable
6. Submit a Pull Request to the `develop` branch

## Commit Messages

Use clear, descriptive commit messages:
- `feat: add user profile page`
- `fix: resolve login issue on iOS`
- `docs: update installation instructions`

## Reporting Bugs

Use GitHub Issues with the bug report template. Include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Flutter/Dart version
- Device information

## Feature Requests

Open a GitHub Issue using the feature request template. Describe:
- The problem you're trying to solve
- Your proposed solution
- Alternatives considered

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
