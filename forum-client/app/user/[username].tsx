import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { LoadingSpinner, ErrorView, ProfileCard } from '../../src/components';
import { profileApi } from '../../src/api';
import { lightTheme } from '../../src/utils/theme';

export default function UserProfileScreen() {
  const { username } = useLocalSearchParams<{ username: string }>();

  const { data: profile, isLoading, error, refetch } = useQuery({
    queryKey: ['profile', username],
    queryFn: () => profileApi.getProfileByUsername(username!),
    enabled: !!username,
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !profile) {
    return <ErrorView message="Failed to load profile" onRetry={() => refetch()} />;
  }

  if (!profile.isPublic) {
    return (
      <View style={styles.container}>
        <View style={styles.privateContainer}>
          <Text style={styles.privateTitle}>Private Profile</Text>
          <Text style={styles.privateMessage}>
            This profile is set to private
          </Text>
        </View>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: profile.username }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <ProfileCard profile={profile} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightTheme.background,
  },
  content: {
    padding: 16,
  },
  privateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  privateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: lightTheme.text,
    marginBottom: 8,
  },
  privateMessage: {
    fontSize: 14,
    color: lightTheme.textSecondary,
    textAlign: 'center',
  },
});
