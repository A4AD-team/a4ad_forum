import api, { setAuthTokens, clearAuthTokens } from './client';
import { AUTH_ENDPOINTS } from './constants';
import type { 
  User, 
  AuthTokens, 
  SignUpRequest, 
  SignInRequest 
} from '../types';

export const authApi = {
  signUp: async (data: SignUpRequest): Promise<AuthTokens> => {
    const response = await api.post<AuthTokens>(AUTH_ENDPOINTS.SIGN_UP, data);
    await setAuthTokens(response.data);
    return response.data;
  },

  signIn: async (data: SignInRequest): Promise<AuthTokens> => {
    const response = await api.post<AuthTokens>(AUTH_ENDPOINTS.SIGN_IN, data);
    await setAuthTokens(response.data);
    return response.data;
  },

  signOut: async (): Promise<void> => {
    await clearAuthTokens();
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<User>('/users/me');
    return response.data;
  },
};
