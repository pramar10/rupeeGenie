import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import Onboarding from "react-native-onboarding-swiper";

export default function OnboardingScreen() {
  const finishOnboarding = async () => {
    await AsyncStorage.setItem("seenOnboarding", "true");
    router.replace("/login");
  };
  return (
    <Onboarding
      onSkip={finishOnboarding}
      onDone={finishOnboarding}
      bottomBarHighlight={false}
      pages={[
        {
          backgroundColor: "#ffffff",
          image: (
            <Image
              source={require("../../assets/images/on-1.png")}
              style={{ width: 250, height: 250, resizeMode: "contain" }}
            />
          ),
          title: "Track Every Rupee",
          subtitle: "Monitor UPI expenses and manage your money smartly.",
        },
        {
          backgroundColor: "#f7faff",
          image: (
            <Image
              source={require("../../assets/images/on-2.png")}
              style={{ width: 250, height: 250, resizeMode: "contain" }}
            />
          ),
          title: "Smart Insights",
          subtitle: "Get spending analytics and monthly reports.",
        },
        {
          backgroundColor: "#eef7ff",
          image: (
            <Image
              source={require("../../assets/images/on-3.png")}
              style={{ width: 250, height: 250, resizeMode: "contain" }}
            />
          ),
          title: "Secure & Fast",
          subtitle: "Your data stays private with secure local storage.",
        },
      ]}
    />
  );
}
