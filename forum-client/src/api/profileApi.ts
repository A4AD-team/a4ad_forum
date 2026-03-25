import api from './client';
import { PROFILE_ENDPOINTS } from './constants';
import type { Profile, UpdateProfileRequest, PaginationParams } from '../types';

export const profileApi = {
  getMyProfile: async (): Promise<Profile> => {
    const response = await api.get<Profile>(PROFILE_ENDPOINTS.ME);
    return response.data;
  },

  updateMyProfile: async (data: UpdateProfileRequest): Promise<Profile> => {
    const response = await api.patch<Profile>(PROFILE_ENDPOINTS.ME, data);
    return response.data;
  },

  getMyStats: async (): Promise<{
    postCount: number;
    commentCount: number;
    reputation: number;
  }> => {
    const response = await api.get(PROFILE_ENDPOINTS.ME_STATS);
    return response.data;
  },

  searchProfiles: async (params: { q: string } & PaginationParams): Promise<{
    results: Profile[];
    count: number;
  }> => {
    const response = await api.get(PROFILE_ENDPOINTS.SEARCH, { params });
    return response.data;
  },

  getProfileByUsername: async (username: string): Promise<Profile> => {
    const response = await api.get<Profile>(PROFILE_ENDPOINTS.BY_USERNAME(username));
    return response.data;
  },
};
