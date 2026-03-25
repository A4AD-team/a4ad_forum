import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { LoadingSpinner, ErrorView, ProfileCard, Button } from '../../components';
import { profileApi } from '../../api';
import { authApi } from '../../api';
import { useAuthStore } from '../../store';
import { lightTheme } from '../../utils/theme';
import { formatDate, formatNumber } from '../../utils/helpers';

export const ProfileScreen: React.FC = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, profile, setUser, setProfile, logout } = useAuthStore();

  const { data: profileData, isLoading, error, refetch } = useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.getMyProfile,
  });

  React.useEffect(() => {
    if (profileData) {
      setProfile(profileData);
    }
  }, [profileData]);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await authApi.signOut();
            logout();
            router.replace('/login');
          },
        },
      ]
    );
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorView message="Failed to load profile" onRetry={() => refetch()} />;
  }

  const displayProfile = profileData || profile;

  if (!displayProfile) {
    return (
      <View style={styles.container}>
        <Text>Profile not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {displayProfile.username?.charAt(0).toUpperCase() || '?'}
          </Text>
        </View>
        <Text style={styles.username}>{displayProfile.username}</Text>
        {displayProfile.fullName && (
          <Text style={styles.fullName}>{displayProfile.fullName}</Text>
        )}
        <Text style={styles.joinDate}>
          Joined {formatDate(displayProfile.joinedAt)}
        </Text>
      </View>

      {displayProfile.bio && (
        <View style={styles.bioContainer}>
          <Text style={styles.bio}>{displayProfile.bio}</Text>
        </View>
      )}

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{formatNumber(displayProfile.reputation)}</Text>
          <Text style={styles.statLabel}>Reputation</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{formatNumber(displayProfile.postCount)}</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{formatNumber(displayProfile.commentCount)}</Text>
          <Text style={styles.statLabel}>Comments</Text>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/edit-profile')}>
          <Ionicons name="person-outline" size={22} color={lightTheme.text} />
          <Text style={styles.menuText}>Edit Profile</Text>
          <Ionicons name="chevron-forward" size={20} color={lightTheme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="settings-outline" size={22} color={lightTheme.text} />
          <Text style={styles.menuText}>Settings</Text>
          <Ionicons name="chevron-forward" size={20} color={lightTheme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="help-circle-outline" size={22} color={lightTheme.text} />
          <Text style={styles.menuText}>Help & Support</Text>
          <Ionicons name="chevron-forward" size={20} color={lightTheme.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={lightTheme.error} />
          <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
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
  header: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: lightTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '700',
  },
  username: {
    fontSize: 24,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 4,
  },
  fullName: {
    fontSize: 16,
    color: lightTheme.textSecondary,
    marginBottom: 4,
  },
  joinDate: {
    fontSize: 14,
    color: lightTheme.textSecondary,
  },
  bioContainer: {
    backgroundColor: lightTheme.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  bio: {
    fontSize: 15,
    color: lightTheme.text,
    lineHeight: 22,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: lightTheme.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: lightTheme.text,
  },
  statLabel: {
    fontSize: 13,
    color: lightTheme.textSecondary,
    marginTop: 4,
  },
  menuContainer: {
    backgroundColor: lightTheme.card,
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: lightTheme.border,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: lightTheme.text,
    marginLeft: 12,
  },
  logoutText: {
    color: lightTheme.error,
  },
});
