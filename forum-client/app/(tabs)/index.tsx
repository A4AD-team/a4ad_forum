import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { PostCard, LoadingSpinner, EmptyState, ErrorView } from '../../src/components';
import { postApi } from '../../src/api';
import { useAuthStore } from '../../src/store';
import { lightTheme } from '../../src/utils/theme';
import type { Post } from '../../src/types';

type SortOption = 'new' | 'hot' | 'top';

export default function HomeScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();
  const [sort, setSort] = useState<SortOption>('new');
  const [refreshing, setRefreshing] = useState(false);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['posts', sort],
    queryFn: () => postApi.getPosts({ sort, limit: 20 }),
  });

  const likeMutation = useMutation({
    mutationFn: ({ postId, isLiked }: { postId: number; isLiked: boolean }) =>
      isLiked ? postApi.unlikePost(postId) : postApi.likePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const handlePostPress = (post: Post) => {
    router.push(`/post/${post.id}`);
  };

  const handleLike = (post: Post) => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    likeMutation.mutate({ postId: post.id, isLiked: post.isLikedByMe });
  };

  const renderSortButton = (option: SortOption, label: string) => (
    <TouchableOpacity
      style={[styles.sortButton, sort === option && styles.sortButtonActive]}
      onPress={() => setSort(option)}
    >
      <Text style={[styles.sortButtonText, sort === option && styles.sortButtonTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>A4AD Forum</Text>
      <View style={styles.sortContainer}>
        {renderSortButton('new', 'New')}
        {renderSortButton('hot', 'Hot')}
        {renderSortButton('top', 'Top')}
      </View>
    </View>
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorView message="Failed to load posts" onRetry={() => refetch()} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.results || []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => handlePostPress(item)}
            onLike={() => handleLike(item)}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState
            icon="document-text-outline"
            title="No Posts Yet"
            message="Be the first to create a post!"
            actionLabel="Create Post"
            onAction={() => router.push('/create-post')}
          />
        }
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={lightTheme.primary}
          />
        }
      />
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/create-post')}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 16,
  },
  sortContainer: {
    flexDirection: 'row',
    backgroundColor: lightTheme.surface,
    borderRadius: 12,
    padding: 4,
  },
  sortButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  sortButtonActive: {
    backgroundColor: lightTheme.primary,
  },
  sortButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: lightTheme.textSecondary,
  },
  sortButtonTextActive: {
    color: '#FFFFFF',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
