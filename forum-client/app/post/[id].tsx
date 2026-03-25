import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { CommentItem, LoadingSpinner, ErrorView } from '../../src/components';
import { postApi, commentApi } from '../../src/api';
import { useAuthStore } from '../../src/store';
import { lightTheme } from '../../src/utils/theme';
import { formatDate, formatNumber } from '../../src/utils/helpers';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAuthStore();
  const [commentText, setCommentText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const postId = parseInt(id, 10);

  const { data: post, isLoading, error, refetch } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => postApi.getPost(postId),
    enabled: !isNaN(postId),
  });

  const { data: commentsData, refetch: refetchComments } = useQuery({
    queryKey: ['comments', id],
    queryFn: () => commentApi.getComments({ postId: id!, limit: 50 }),
    enabled: !!id,
  });

  const likePostMutation = useMutation({
    mutationFn: () => post?.isLikedByMe 
      ? postApi.unlikePost(postId)
      : postApi.likePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
  });

  const createCommentMutation = useMutation({
    mutationFn: (content: string) => commentApi.createComment({
      postId: id!,
      parentCommentId: replyingTo || undefined,
      content,
    }),
    onSuccess: () => {
      setCommentText('');
      setReplyingTo(null);
      queryClient.invalidateQueries({ queryKey: ['comments', id] });
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
  });

  const handleSubmitComment = () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    if (commentText.trim()) {
      createCommentMutation.mutate(commentText.trim());
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !post) {
    return <ErrorView message="Failed to load post" onRetry={refetch} />;
  }

  const comments = commentsData?.results || [];
  const isOwner = user?.id === post.authorId?.toString();

  return (
    <>
      <Stack.Screen options={{ title: 'Post' }} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={100}
      >
        <ScrollView style={styles.scrollView}>
          <View style={styles.postContainer}>
            <View style={styles.header}>
              <View style={styles.authorInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {post.authorUsername?.charAt(0).toUpperCase() || '?'}
                  </Text>
                </View>
                <View>
                  <Text style={styles.authorName}>{post.authorUsername}</Text>
                  <Text style={styles.timestamp}>{formatDate(post.createdAt)}</Text>
                </View>
              </View>
              {isOwner && (
                <TouchableOpacity onPress={() => router.push(`/edit-post/${post.id}`)}>
                  <Ionicons name="ellipsis-horizontal" size={24} color={lightTheme.textSecondary} />
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.content}>{post.content}</Text>

            {post.tags.length > 0 && (
              <View style={styles.tagsContainer}>
                {post.tags.map((tag: string, index: number) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.tag}
                    onPress={() => router.push('/(tabs)/search')}
                  >
                    <Text style={styles.tagText}>#{tag}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Ionicons name="eye-outline" size={20} color={lightTheme.textSecondary} />
                <Text style={styles.statText}>{formatNumber(post.views)} views</Text>
              </View>
              <TouchableOpacity
                style={styles.stat}
                onPress={() => likePostMutation.mutate()}
              >
                <Ionicons
                  name={post.isLikedByMe ? 'heart' : 'heart-outline'}
                  size={20}
                  color={post.isLikedByMe ? lightTheme.error : lightTheme.textSecondary}
                />
                <Text style={[styles.statText, post.isLikedByMe && styles.likedText]}>
                  {formatNumber(post.likesCount)} likes
                </Text>
              </TouchableOpacity>
              <View style={styles.stat}>
                <Ionicons name="chatbubble-outline" size={20} color={lightTheme.textSecondary} />
                <Text style={styles.statText}>{comments.length} comments</Text>
              </View>
            </View>
          </View>

          <View style={styles.commentsSection}>
            <Text style={styles.commentsTitle}>Comments</Text>
            {comments.length === 0 ? (
              <View style={styles.noComments}>
                <Text style={styles.noCommentsText}>No comments yet. Be the first!</Text>
              </View>
            ) : (
              comments.map((comment: any) => (
                <CommentItem
                  key={comment.commentId}
                  comment={comment}
                  isOwner={user?.id === comment.authorId}
                  onReply={() => setReplyingTo(comment.commentId)}
                />
              ))
            )}
          </View>
        </ScrollView>

        <View style={styles.commentInputContainer}>
          {replyingTo && (
            <View style={styles.replyingIndicator}>
              <Text style={styles.replyingText}>Replying to comment</Text>
              <TouchableOpacity onPress={() => setReplyingTo(null)}>
                <Ionicons name="close" size={20} color={lightTheme.textSecondary} />
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.inputRow}>
            <TextInput
              style={styles.commentInput}
              placeholder={isAuthenticated ? "Write a comment..." : "Sign in to comment"}
              placeholderTextColor={lightTheme.textSecondary}
              value={commentText}
              onChangeText={setCommentText}
              multiline
              maxLength={4000}
            />
            <TouchableOpacity
              style={[styles.sendButton, !commentText.trim() && styles.sendButtonDisabled]}
              onPress={handleSubmitComment}
              disabled={!commentText.trim() || createCommentMutation.isPending}
            >
              <Ionicons name="send" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
  },
  scrollView: {
    flex: 1,
  },
  postContainer: {
    padding: 16,
    backgroundColor: lightTheme.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: lightTheme.text,
  },
  timestamp: {
    fontSize: 13,
    color: lightTheme.textSecondary,
    marginTop: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 12,
    lineHeight: 28,
  },
  content: {
    fontSize: 16,
    color: lightTheme.text,
    lineHeight: 24,
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  tag: {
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
  },
  statsContainer: {
    flexDirection: 'row',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: lightTheme.border,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  statText: {
    fontSize: 14,
    color: lightTheme.textSecondary,
    marginLeft: 6,
  },
  likedText: {
    color: lightTheme.error,
  },
  commentsSection: {
    padding: 16,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 16,
  },
  noComments: {
    padding: 24,
    alignItems: 'center',
  },
  noCommentsText: {
    fontSize: 14,
    color: lightTheme.textSecondary,
  },
  commentInputContainer: {
    padding: 12,
    backgroundColor: lightTheme.card,
    borderTopWidth: 1,
    borderTopColor: lightTheme.border,
  },
  replyingIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: lightTheme.surface,
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  replyingText: {
    fontSize: 13,
    color: lightTheme.textSecondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  commentInput: {
    flex: 1,
    backgroundColor: lightTheme.inputBackground,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: lightTheme.text,
    maxHeight: 100,
    marginRight: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: lightTheme.textSecondary,
  },
});
