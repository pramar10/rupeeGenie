import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";

export default function RootScreen() {
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const seen = await AsyncStorage.getItem("seenOnboarding");
        if (!seen) {
          router.replace("/onboarding");
        } else {
          router.replace("/login");
        }
      } catch (err) {
        console.log("Error checking onboarding:", err);
        router.replace("/onboarding");
      } finally {
        setChecking(false);
      }
    };

    checkOnboarding();
  }, []);

  if (checking) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <View style={{ flex: 1 }} />;
}
