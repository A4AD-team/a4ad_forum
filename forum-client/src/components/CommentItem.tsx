import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../utils/theme';
import type { Comment } from '../types';
import { formatDate } from '../utils/helpers';

interface CommentItemProps {
  comment: Comment;
  onLike?: () => void;
  onReply?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isOwner?: boolean;
  isReply?: boolean;
}

export const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  onLike,
  onReply,
  onEdit,
  onDelete,
  isOwner = false,
  isReply = false,
}) => {
  if (comment.isDeleted) {
    return (
      <View style={[styles.container, isReply && styles.replyContainer]}>
        <Text style={styles.deletedText}>[Comment deleted]</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, isReply && styles.replyContainer]}>
      <View style={styles.header}>
        <View style={styles.authorInfo}>
          <View style={[styles.avatar, isReply && styles.avatarSmall]}>
            <Text style={[styles.avatarText, isReply && styles.avatarTextSmall]}>
              {comment.authorUsername?.charAt(0).toUpperCase() || '?'}
            </Text>
          </View>
          <View>
            <Text style={styles.authorName}>{comment.authorUsername}</Text>
            <Text style={styles.timestamp}>{formatDate(comment.createdAt)}</Text>
          </View>
        </View>
        
        {isOwner && (
          <View style={styles.actions}>
            <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
              <Ionicons name="pencil-outline" size={18} color={lightTheme.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
              <Ionicons name="trash-outline" size={18} color={lightTheme.error} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Text style={styles.content}>{comment.content}</Text>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.stat} onPress={onLike}>
          <Ionicons 
            name={comment.isLikedByMe ? 'heart' : 'heart-outline'} 
            size={16} 
            color={comment.isLikedByMe ? lightTheme.error : lightTheme.textSecondary} 
          />
          <Text style={[styles.statText, comment.isLikedByMe && styles.likedText]}>
            {comment.likesCount}
          </Text>
        </TouchableOpacity>
        
        {!isReply && onReply && (
          <TouchableOpacity style={styles.replyButton} onPress={onReply}>
            <Ionicons name="chatbubble-outline" size={16} color={lightTheme.textSecondary} />
            <Text style={styles.replyText}>Reply</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  replyContainer: {
    marginLeft: 24,
    backgroundColor: lightTheme.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: lightTheme.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  avatarTextSmall: {
    fontSize: 12,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: lightTheme.text,
  },
  timestamp: {
    fontSize: 12,
    color: lightTheme.textSecondary,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 4,
    marginLeft: 8,
  },
  content: {
    fontSize: 14,
    color: lightTheme.text,
    lineHeight: 20,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontSize: 13,
    color: lightTheme.textSecondary,
    marginLeft: 4,
  },
  likedText: {
    color: lightTheme.error,
  },
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyText: {
    fontSize: 13,
    color: lightTheme.textSecondary,
    marginLeft: 4,
  },
  deletedText: {
    fontSize: 13,
    color: lightTheme.textSecondary,
    fontStyle: 'italic',
  },
});
