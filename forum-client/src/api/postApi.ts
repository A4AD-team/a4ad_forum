import api from './client';
import { POST_ENDPOINTS } from './constants';
import type { 
  Post, 
  CreatePostRequest, 
  UpdatePostRequest, 
  PaginationParams,
  PaginatedResponse 
} from '../types';

export const postApi = {
  getPosts: async (params?: PaginationParams): Promise<PaginatedResponse<Post>> => {
    const response = await api.get<PaginatedResponse<Post>>(POST_ENDPOINTS.LIST, { params });
    return response.data;
  },

  getPost: async (id: number): Promise<Post> => {
    const response = await api.get<Post>(POST_ENDPOINTS.BY_ID(id));
    return response.data;
  },

  searchPosts: async (params: { q: string } & PaginationParams): Promise<PaginatedResponse<Post>> => {
    const response = await api.get<PaginatedResponse<Post>>(POST_ENDPOINTS.SEARCH, { params });
    return response.data;
  },

  getHotPosts: async (params?: PaginationParams): Promise<PaginatedResponse<Post>> => {
    const response = await api.get<PaginatedResponse<Post>>(POST_ENDPOINTS.HOT, { params });
    return response.data;
  },

  getTopPosts: async (params?: PaginationParams): Promise<PaginatedResponse<Post>> => {
    const response = await api.get<PaginatedResponse<Post>>(POST_ENDPOINTS.TOP, { params });
    return response.data;
  },

  createPost: async (data: CreatePostRequest): Promise<Post> => {
    const response = await api.post<Post>(POST_ENDPOINTS.LIST, data);
    return response.data;
  },

  updatePost: async (id: number, data: UpdatePostRequest): Promise<Post> => {
    const response = await api.patch<Post>(POST_ENDPOINTS.BY_ID(id), data);
    return response.data;
  },

  deletePost: async (id: number): Promise<void> => {
    await api.delete(POST_ENDPOINTS.BY_ID(id));
  },

  likePost: async (id: number): Promise<Post> => {
    const response = await api.post<Post>(POST_ENDPOINTS.LIKE(id));
    return response.data;
  },

  unlikePost: async (id: number): Promise<Post> => {
    const response = await api.delete<Post>(POST_ENDPOINTS.LIKE(id));
    return response.data;
  },
};
