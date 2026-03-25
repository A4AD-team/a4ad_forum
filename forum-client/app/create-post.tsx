import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
  Keyboard,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input } from '../src/components';
import { postApi } from '../src/api';
import { lightTheme } from '../src/utils/theme';

export default function CreatePostScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 300) {
      newErrors.title = 'Title must be less than 300 characters';
    }
    
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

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

  const handleSubmit = async () => {
    Keyboard.dismiss();
    if (!validate()) return;
    
    setLoading(true);
    try {
      const post = await postApi.createPost({
        title: title.trim(),
        content: content.trim(),
        tags,
      });
      router.replace(`/post/${post.id}`);
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to create post';
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Create Post', headerShown: false }} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={28} color={lightTheme.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Create Post</Text>
            <View style={{ width: 28 }} />
          </View>

          <View style={styles.form}>
            <Input
              label="Title"
              placeholder="Enter a title for your post"
              value={title}
              onChangeText={setTitle}
              maxLength={300}
              error={errors.title}
            />

            <View style={styles.contentContainer}>
              <Text style={styles.label}>Content</Text>
              <Input
                placeholder="Write your post content..."
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={8}
                style={styles.contentInput}
                containerStyle={styles.contentInputContainer}
                error={errors.content}
              />
            </View>

            <View style={styles.tagsSection}>
              <Text style={styles.label}>Tags (optional, max 5)</Text>
              <View style={styles.tagInputContainer}>
                <Input
                  placeholder="Add a tag"
                  value={tagInput}
                  onChangeText={setTagInput}
                  onSubmitEditing={handleAddTag}
                  returnKeyType="done"
                  containerStyle={styles.tagInput}
                />
                <TouchableOpacity 
                  style={styles.addTagButton} 
                  onPress={handleAddTag}
                  disabled={!tagInput.trim() || tags.length >= 5}
                >
                  <Ionicons name="add" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              
              {tags.length > 0 && (
                <View style={styles.tagsContainer}>
                  {tags.map((tag) => (
                    <TouchableOpacity
                      key={tag}
                      style={styles.tag}
                      onPress={() => handleRemoveTag(tag)}
                    >
                      <Text style={styles.tagText}>#{tag}</Text>
                      <Ionicons name="close-circle" size={16} color={lightTheme.primary} />
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <Button
              title="Publish Post"
              onPress={handleSubmit}
              loading={loading}
              style={styles.submitButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: lightTheme.text,
  },
  form: {
    padding: 16,
  },
  contentContainer: {
    marginBottom: 16,
  },
  contentInputContainer: {
    marginBottom: 0,
  },
  contentInput: {
    height: 150,
    textAlignVertical: 'top',
    paddingTop: 14,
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
  submitButton: {
    marginTop: 8,
  },
});
