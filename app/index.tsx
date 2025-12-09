import { ACCESS_TOKEN_KEY, ONBOARDING_KEY } from '@/utils/secureStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';

export default function RootScreen() {
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const seen = await AsyncStorage.getItem(ONBOARDING_KEY);
        if (!seen) {
          router.replace('/(auth)/onboarding');
          return;
        }
        const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
        if (token) {
          router.replace('/(protected)/(tabs)/(home)');
        } else {
          router.replace('/(auth)/login');
        }
      } catch (err) {
        console.log('Error checking onboarding/auth:', err);
        router.replace('/(auth)/onboarding');
      }
    };

    bootstrap();
  }, []);

  return (
    <View className="flex-1 justify-center items-center">
      <ActivityIndicator size="large" />
    </View>
  );
}