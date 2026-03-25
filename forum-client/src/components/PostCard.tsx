import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../utils/theme';
import type { Post } from '../types';
import { formatDate, formatNumber } from '../utils/helpers';

interface PostCardProps {
  post: Post;
  onPress: () => void;
  onLike?: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onPress, onLike }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.authorInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {post.authorUsername.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.authorName}>{post.authorUsername}</Text>
            <Text style={styles.timestamp}>{formatDate(post.createdAt)}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={2}>{post.title}</Text>
      <Text style={styles.content} numberOfLines={3}>{post.content}</Text>

      {post.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {post.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.stat}>
          <Ionicons name="eye-outline" size={18} color={lightTheme.textSecondary} />
          <Text style={styles.statText}>{formatNumber(post.views)}</Text>
        </View>
        
        <TouchableOpacity style={styles.stat} onPress={onLike}>
          <Ionicons 
            name={post.isLikedByMe ? 'heart' : 'heart-outline'} 
            size={18} 
            color={post.isLikedByMe ? lightTheme.error : lightTheme.textSecondary} 
          />
          <Text style={[styles.statText, post.isLikedByMe && styles.likedText]}>
            {formatNumber(post.likesCount)}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.stat}>
          <Ionicons name="chatbubble-outline" size={18} color={lightTheme.textSecondary} />
          <Text style={styles.statText}>{formatNumber(post.commentsCount)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: lightTheme.text,
  },
  timestamp: {
    fontSize: 12,
    color: lightTheme.textSecondary,
    marginTop: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 8,
    lineHeight: 24,
  },
  content: {
    fontSize: 14,
    color: lightTheme.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tag: {
    backgroundColor: lightTheme.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 12,
    color: lightTheme.primary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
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
    marginLeft: 4,
  },
  likedText: {
    color: lightTheme.error,
  },
});
