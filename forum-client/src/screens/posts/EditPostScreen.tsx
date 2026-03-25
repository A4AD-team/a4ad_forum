import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { LoadingSpinner, ErrorView, Button, Input } from '../../components';
import { postApi } from '../../api';
import { lightTheme } from '../../utils/theme';

export const EditPostScreen: React.FC = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const postId = parseInt(id, 10);

  const { data: post, isLoading, error } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => postApi.getPost(postId),
    enabled: !isNaN(postId),
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setTags(post.tags || []);
    }
  }, [post]);

  const updateMutation = useMutation({
    mutationFn: () => postApi.updatePost(postId, {
      title: title.trim(),
      content: content.trim(),
      tags,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
      router.back();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.response?.data?.error || 'Failed to update post');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => postApi.deletePost(postId),
    onSuccess: () => {
      router.replace('/(tabs)/home');
    },
    onError: (error: any) => {
      Alert.alert('Error', error.response?.data?.error || 'Failed to delete post');
    },
  });

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags([...tags, tag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Post',
      'Are you sure you want to delete this post? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteMutation.mutate() },
      ]
    );
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !post) {
    return <ErrorView message="Failed to load post" />;
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Edit Post' }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Input
          label="Title"
          value={title}
          onChangeText={setTitle}
          maxLength={300}
        />

        <View style={styles.contentContainer}>
          <Text style={styles.label}>Content</Text>
          <Input
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={8}
            style={styles.contentInput}
            containerStyle={styles.contentInputContainer}
          />
        </View>

        <View style={styles.tagsSection}>
          <Text style={styles.label}>Tags</Text>
          <View style={styles.tagInputContainer}>
            <Input
              placeholder="Add a tag"
              value={tagInput}
              onChangeText={setTagInput}
              onSubmitEditing={handleAddTag}
              returnKeyType="done"
              containerStyle={styles.tagInput}
            />
            <TouchableOpacity style={styles.addTagButton} onPress={handleAddTag}>
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          
          {tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {tags.map((tag) => (
                <TouchableOpacity key={tag} style={styles.tag} onPress={() => handleRemoveTag(tag)}>
                  <Text style={styles.tagText}>#{tag}</Text>
                  <Ionicons name="close-circle" size={16} color={lightTheme.primary} />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.actions}>
          <Button
            title="Save Changes"
            onPress={() => updateMutation.mutate()}
            loading={updateMutation.isPending}
            style={styles.saveButton}
          />
          <Button
            title="Delete Post"
            onPress={handleDelete}
            variant="outline"
            loading={deleteMutation.isPending}
            style={styles.deleteButton}
            textStyle={styles.deleteButtonText}
          />
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
  },
  content: {
    padding: 16,
  },
  contentContainer: {
    marginBottom: 16,
  },
  contentInput: {
    height: 150,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  contentInputContainer: {
    marginBottom: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: lightTheme.text,
    marginBottom: 8,
  },
  tagsSection: {
    marginBottom: 24,
  },
  tagInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tagInput: {
    flex: 1,
    marginRight: 8,
  },
  addTagButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightTheme.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
    color: lightTheme.primary,
    marginRight: 4,
  },
  actions: {
    marginTop: 16,
  },
  saveButton: {
    marginBottom: 12,
  },
  deleteButton: {
    borderColor: lightTheme.error,
  },
  deleteButtonText: {
    color: lightTheme.error,
  },
});
