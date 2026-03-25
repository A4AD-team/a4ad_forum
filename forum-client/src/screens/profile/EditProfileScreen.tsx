import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Input } from '../../components';
import { profileApi } from '../../api';
import { useAuthStore } from '../../store';
import { lightTheme } from '../../utils/theme';

export const EditProfileScreen: React.FC = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { profile } = useAuthStore();
  
  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [location, setLocation] = useState(profile?.location || '');
  const [loading, setLoading] = useState(false);

  const updateMutation = useMutation({
    mutationFn: () => profileApi.updateMyProfile({
      fullName: fullName.trim() || undefined,
      bio: bio.trim() || undefined,
      location: location.trim() || undefined,
    }),
    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(['profile'], updatedProfile);
      router.back();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.response?.data?.error || 'Failed to update profile');
    },
  });

  const handleSubmit = () => {
    setLoading(true);
    updateMutation.mutate();
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Edit Profile' }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
          maxLength={190}
        />

        <Input
          label="Bio"
          placeholder="Tell us about yourself"
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
          maxLength={500}
          style={styles.bioInput}
          containerStyle={styles.bioContainer}
        />

        <Input
          label="Location"
          placeholder="Where are you from?"
          value={location}
          onChangeText={setLocation}
          maxLength={100}
        />

        <Button
          title="Save Changes"
          onPress={handleSubmit}
          loading={loading}
          style={styles.button}
        />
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
  bioContainer: {
    marginBottom: 16,
  },
  bioInput: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  button: {
    marginTop: 16,
  },
});
