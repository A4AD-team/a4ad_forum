import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { lightTheme } from '../utils/theme';
import type { Profile } from '../types';
import { formatNumber } from '../utils/helpers';

interface ProfileCardProps {
  profile: Profile;
  onPress?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress} 
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {profile.username.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.username}>{profile.username}</Text>
        {profile.fullName && (
          <Text style={styles.fullName}>{profile.fullName}</Text>
        )}
        {profile.bio && (
          <Text style={styles.bio} numberOfLines={2}>{profile.bio}</Text>
        )}
        
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{formatNumber(profile.reputation)}</Text>
            <Text style={styles.statLabel}>Reputation</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{formatNumber(profile.postCount)}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{formatNumber(profile.commentCount)}</Text>
            <Text style={styles.statLabel}>Comments</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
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
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  username: {
    fontSize: 18,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 2,
  },
  fullName: {
    fontSize: 14,
    color: lightTheme.textSecondary,
    marginBottom: 4,
  },
  bio: {
    fontSize: 13,
    color: lightTheme.textSecondary,
    lineHeight: 18,
    marginBottom: 8,
  },
  stats: {
    flexDirection: 'row',
    marginTop: 8,
  },
  statItem: {
    marginRight: 20,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: lightTheme.text,
  },
  statLabel: {
    fontSize: 11,
    color: lightTheme.textSecondary,
    marginTop: 2,
  },
});
