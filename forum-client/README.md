# A4AD Forum - React Native Client

A modern, cross-platform forum mobile application built with React Native (Expo) for the A4AD microservices backend.

## Features

- **Authentication**: JWT-based sign in/sign up with secure token storage
- **Posts**: Create, view, edit, delete posts with tags
- **Comments**: Threaded comments with likes and replies
- **Search**: Full-text search across posts
- **Profiles**: View and edit user profiles
- **Dark Mode**: System-aware theming

## Tech Stack

- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand + React Query
- **HTTP Client**: Axios with interceptors
- **Styling**: StyleSheet API

## Project Structure

```
forum-client/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigation screens
│   │   ├── index.tsx       # Home screen
│   │   ├── search.tsx      # Search screen
│   │   └── profile.tsx     # Profile screen
│   ├── auth/               # Auth screens
│   │   ├── login.tsx       # Login
│   │   └── register.tsx    # Register
│   ├── post/               # Post screens
│   │   └── [id].tsx        # Post detail
│   ├── create-post.tsx      # Create post modal
│   ├── edit-post/          # Edit post screens
│   ├── edit-profile.tsx     # Edit profile
│   └── user/               # User profile screens
├── src/
│   ├── api/                # API client and endpoints
│   │   ├── client.ts       # Axios instance with interceptors
│   │   ├── constants.ts    # API endpoints and config
│   │   ├── authApi.ts      # Authentication API
│   │   ├── postApi.ts      # Posts API
│   │   ├── commentApi.ts   # Comments API
│   │   └── profileApi.ts   # Profile API
│   ├── components/         # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── PostCard.tsx
│   │   ├── CommentItem.tsx
│   │   ├── ProfileCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── EmptyState.tsx
│   │   └── ErrorView.tsx
│   ├── store/              # Zustand stores
│   │   └── index.ts        # Auth and UI stores
│   ├── types/              # TypeScript types
│   │   └── index.ts        # All type definitions
│   ├── utils/              # Utility functions
│   │   ├── theme.ts        # Color themes
│   │   └── helpers.ts      # Helper functions
│   └── hooks/              # Custom React hooks
└── assets/                 # Images and fonts
```

## Backend API

This client connects to the A4AD microservices backend:

| Service | Port | Description |
|---------|------|-------------|
| API Gateway | 8080 | Main entry point |
| Auth Service | 8081 | Authentication & Users |
| Profile Service | 8082 | User Profiles |
| Post Service | 8083 | Posts & Likes |
| Comment Service | 8084 | Comments |

### API Endpoints

**Authentication**
- `POST /api/v1/auth/sign_up` - Register new user
- `POST /api/v1/auth/sign_in` - Login
- `GET /api/v1/users/me` - Get current user

**Posts**
- `GET /api/v1/posts` - List posts (supports `?sort=new|hot|top`)
- `GET /api/v1/posts/:id` - Get single post
- `POST /api/v1/posts` - Create post
- `PATCH /api/v1/posts/:id` - Update post
- `DELETE /api/v1/posts/:id` - Delete post
- `POST /api/v1/posts/:id/like` - Like post
- `DELETE /api/v1/posts/:id/like` - Unlike post

**Comments**
- `GET /api/v1/comments?postId=xxx` - List comments
- `POST /api/v1/comments` - Create comment
- `PATCH /api/v1/comments/:id` - Update comment
- `DELETE /api/v1/comments/:id` - Delete comment

**Profiles**
- `GET /api/v1/profiles/me` - Get my profile
- `PATCH /api/v1/profiles/me` - Update profile
- `GET /api/v1/profiles/:username` - Get profile by username

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd forum-client
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

4. Create environment file:
   ```bash
   cp .env.example .env
   ```

5. Update `.env` with your backend URL:
   ```
   API_BASE_URL=http://localhost:8080/api/v1
   ```

### Running the App

**Development (Web)**
```bash
npm run web
```

**Development (Android)**
```bash
npm run android
```

**Development (iOS)**
```bash
npm run ios
```

**Start Expo Server**
```bash
npm start
```

### Building for Production

**Android APK**
```bash
npm run prebuild
npm run build:android
```

**iOS**
```bash
npm run prebuild
npm run build:ios
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
API_BASE_URL=http://localhost:8080/api/v1

# Development
EXPO_DEV_CLIENT=true
```

## Authentication Flow

1. User enters credentials on login screen
2. Server validates and returns JWT tokens
3. Access token stored securely using `expo-secure-store`
4. Axios interceptor adds token to all requests
5. Token refresh handled automatically on 401 responses

## Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| expo | ~54.0.33 | Framework |
| expo-router | ~6.0.23 | File-based routing |
| @tanstack/react-query | ^5.95.2 | Server state management |
| zustand | ^5.0.3 | Client state management |
| axios | ^1.7.9 | HTTP client |
| expo-secure-store | ~15.0.5 | Secure token storage |

## License

MIT License
