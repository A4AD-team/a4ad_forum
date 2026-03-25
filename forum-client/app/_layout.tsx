import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuthStore } from '../src/store';
import { authApi } from '../src/api';
import { lightTheme } from '../src/utils/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function useAuthCheck() {
  const { setUser, setLoading, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (isAuthenticated) {
          const user = await authApi.getCurrentUser();
          setUser(user);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return false;
}

function RootLayoutContent() {
  useAuthCheck();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: lightTheme.background,
        },
        headerTintColor: lightTheme.text,
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: lightTheme.background,
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="auth/login" options={{ title: 'Sign In' }} />
      <Stack.Screen name="auth/register" options={{ title: 'Create Account' }} />
      <Stack.Screen name="post/[id]" options={{ title: 'Post' }} />
      <Stack.Screen name="create-post" options={{ presentation: 'modal', title: 'Create Post' }} />
      <Stack.Screen name="edit-post/[id]" options={{ presentation: 'modal', title: 'Edit Post' }} />
      <Stack.Screen name="edit-profile" options={{ title: 'Edit Profile' }} />
      <Stack.Screen name="user/[username]" options={{ title: 'Profile' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <RootLayoutContent />
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: lightTheme.background,
  },
});
