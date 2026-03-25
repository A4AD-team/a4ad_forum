export interface User {
  id: string;
  email: string;
  fullName?: string;
  roles?: string[];
  permissions?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  accessExpiresAt: string;
  refreshExpiresAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  username: string;
  email: string;
  fullName?: string;
  bio?: string;
  location?: string;
  isPublic: boolean;
  postCount: number;
  commentCount: number;
  reputation: number;
  avatarUrl?: string;
  joinedAt: string;
  updatedAt: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
  authorUsername: string;
  authorAvatarUrl?: string;
  tags: string[];
  views: number;
  likesCount: number;
  commentsCount: number;
  isLikedByMe: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface Comment {
  commentId: string;
  postId: string;
  parentCommentId?: string;
  authorId: string;
  authorUsername: string;
  authorAvatarUrl?: string;
  content: string;
  likesCount: number;
  isLikedByMe: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
  cursor?: string;
  sort?: 'new' | 'hot' | 'top' | 'asc' | 'desc';
  tag?: string;
  author?: string;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next?: string;
  previous?: string;
}

export interface ApiError {
  error: string;
  code?: string;
}

export interface SignUpRequest {
  email: string;
  password: string;
  fullName?: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface CreatePostRequest {
  title: string;
  content: string;
  tags?: string[];
}

export interface UpdatePostRequest {
  title?: string;
  content?: string;
  tags?: string[];
}

export interface CreateCommentRequest {
  postId: string;
  parentCommentId?: string;
  content: string;
}

export interface UpdateCommentRequest {
  content: string;
}

export interface UpdateProfileRequest {
  fullName?: string;
  bio?: string;
  location?: string;
  isPublic?: boolean;
}
