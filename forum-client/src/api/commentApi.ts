import api from './client';
import { COMMENT_ENDPOINTS } from './constants';
import type { 
  Comment, 
  CreateCommentRequest, 
  UpdateCommentRequest, 
  PaginationParams,
  PaginatedResponse 
} from '../types';

export const commentApi = {
  getComments: async (params: { 
    postId: string 
  } & PaginationParams): Promise<PaginatedResponse<Comment>> => {
    const response = await api.get<PaginatedResponse<Comment>>(COMMENT_ENDPOINTS.LIST, { params });
    return response.data;
  },

  getComment: async (commentId: string): Promise<Comment> => {
    const response = await api.get<Comment>(COMMENT_ENDPOINTS.BY_ID(commentId));
    return response.data;
  },

  createComment: async (data: CreateCommentRequest): Promise<Comment> => {
    const response = await api.post<Comment>(COMMENT_ENDPOINTS.LIST, data);
    return response.data;
  },

  updateComment: async (commentId: string, data: UpdateCommentRequest): Promise<Comment> => {
    const response = await api.patch<Comment>(COMMENT_ENDPOINTS.BY_ID(commentId), data);
    return response.data;
  },

  deleteComment: async (commentId: string): Promise<void> => {
    await api.delete(COMMENT_ENDPOINTS.BY_ID(commentId));
  },

  likeComment: async (commentId: string): Promise<Comment> => {
    const response = await api.post<Comment>(COMMENT_ENDPOINTS.LIKE(commentId));
    return response.data;
  },

  unlikeComment: async (commentId: string): Promise<Comment> => {
    const response = await api.delete<Comment>(COMMENT_ENDPOINTS.LIKE(commentId));
    return response.data;
  },

  restoreComment: async (commentId: string): Promise<Comment> => {
    const response = await api.post<Comment>(`${COMMENT_ENDPOINTS.BY_ID(commentId)}/restore`);
    return response.data;
  },
};
