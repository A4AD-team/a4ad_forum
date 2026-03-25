import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { PostCard, LoadingSpinner, EmptyState, ErrorView } from '../../src/components';
import { postApi } from '../../src/api';
import { useAuthStore } from '../../src/store';
import { lightTheme } from '../../src/utils/theme';
import type { Post } from '../../src/types';

export default function SearchScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [query, setQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['search', searchQuery],
    queryFn: () => postApi.searchPosts({ q: searchQuery, limit: 20 }),
    enabled: searchQuery.length > 0,
  });

  const handleSearch = () => {
    if (query.trim()) {
      setSearchQuery(query.trim());
    }
  };

  const handlePostPress = (post: Post) => {
    router.push(`/post/${post.id}`);
  };

  const renderItem = ({ item }: { item: Post }) => (
    <PostCard post={item} onPress={() => handlePostPress(item)} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={lightTheme.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search posts..."
            placeholderTextColor={lightTheme.textSecondary}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={20} color={lightTheme.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorView message="Search failed" onRetry={() => refetch()} />
      ) : !searchQuery ? (
        <EmptyState
          icon="search-outline"
          title="Search Posts"
          message="Enter a search term to find posts"
        />
      ) : data?.results.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title="No Results"
          message={`No posts found for "${searchQuery}"`}
        />
      ) : (
        <FlatList
          data={data?.results || []}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: lightTheme.text,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
});
