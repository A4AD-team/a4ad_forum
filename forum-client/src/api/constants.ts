export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:8080/api/v1'
  : 'http://localhost:8080/api/v1';

export const AUTH_ENDPOINTS = {
  SIGN_UP: '/auth/sign_up',
  SIGN_IN: '/auth/sign_in',
};

export const USER_ENDPOINTS = {
  ME: '/users/me',
};

export const PROFILE_ENDPOINTS = {
  ME: '/profiles/me',
  ME_STATS: '/profiles/me/stats',
  SEARCH: '/profiles/search',
  BY_USERNAME: (username: string) => `/profiles/${username}`,
  ADMIN_LIST: '/admin/profiles',
};

export const POST_ENDPOINTS = {
  LIST: '/posts',
  SEARCH: '/posts/search',
  HOT: '/posts/hot',
  TOP: '/posts/top',
  BY_ID: (id: number) => `/posts/${id}`,
  LIKE: (id: number) => `/posts/${id}/like`,
};

export const COMMENT_ENDPOINTS = {
  LIST: '/comments',
  BY_ID: (id: string) => `/comments/${id}`,
  LIKE: (id: string) => `/comments/${id}/like`,
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
};

export const TOKEN_EXPIRY_BUFFER = 5 * 60 * 1000;
