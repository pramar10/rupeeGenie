import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState, useRef } from "react";
import { View, FlatList, TouchableOpacity, Animated } from "react-native";
import { MotiView, MotiText } from "moti";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "@/utils/constants";

export default function OnboardingScreen() {
  const finishOnboarding = async () => {
    await AsyncStorage.setItem("seenOnboarding", "true");
    router.replace("/login");
  };

  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const pages = [
    {
      image: (
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 700 }}
          style={{ alignItems: "center" }}
        >
          <Image
            source={require("../../assets/images/on-1.png")}
            style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT * 0.55, resizeMode: "contain" }}
          />
        </MotiView>
      ),
      title: (
        <MotiText
          from={{ opacity: 0, translateY: 18 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150, duration: 500 }}
          style={{
            color: "#00E5FF",
            fontSize: 26,
            fontWeight: "700",
            textAlign: "center",
            marginTop: 20,
          }}
        >
          Track Every Rupee
        </MotiText>
      ),
      subtitle: (
        <MotiText
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 300, duration: 500 }}
          style={{
            color: "#A3B5C1",
            fontSize: 14,
            textAlign: "center",
            paddingHorizontal: 20,
            marginTop: 8,
            lineHeight: 20,
          }}
        >
          Monitor UPI expenses and manage your money smartly.
        </MotiText>
      ),
    },
    {
      image: (
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 700 }}
          style={{ alignItems: "center" }}
        >
          <Image
            source={require("../../assets/images/board_2.png")}
            style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT * 0.55, resizeMode: "contain" }}
          />
        </MotiView>
      ),
      title: (
        <MotiText
          from={{ opacity: 0, translateY: 18 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150, duration: 500 }}
          style={{
            color: "#00E5FF",
            fontSize: 26,
            fontWeight: "700",
            textAlign: "center",
            marginTop: 20,
          }}
        >
          Smart Insights
        </MotiText>
      ),
      subtitle: (
        <MotiText
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 300, duration: 500 }}
          style={{
            color: "#A3B5C1",
            fontSize: 14,
            textAlign: "center",
            paddingHorizontal: 20,
            marginTop: 8,
            lineHeight: 20,
          }}
        >
          Get spending analytics and monthly reports.
        </MotiText>
      ),
    },
    {
      image: (
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 700 }}
          style={{ alignItems: "center" }}
        >
          <Image
            source={require("../../assets/images/board_3.png")}
            style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT * 0.55, resizeMode: "contain" }}
          />
        </MotiView>
      ),
      title: (
        <MotiText
          from={{ opacity: 0, translateY: 18 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150, duration: 500 }}
          style={{
            color: "#00E5FF",
            fontSize: 26,
            fontWeight: "700",
            textAlign: "center",
            marginTop: 20,
          }}
        >
          Secure & Fast
        </MotiText>
      ),
      subtitle: (
        <MotiText
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 300, duration: 500 }}
          style={{
            color: "#A3B5C1",
            fontSize: 14,
            textAlign: "center",
            paddingHorizontal: 20,
            marginTop: 8,
            lineHeight: 20,
          }}
        >
          Your data stays private with secure local storage.
        </MotiText>
      ),
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#0A0F14" }}>
      <FlatList
        ref={listRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={pages}
        keyExtractor={(_, i) => i.toString()}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
          setIndex(i);
        }}
        renderItem={({ item }) => (
          <View
            style={{
              width: SCREEN_WIDTH,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {item.image}
            {item.title}
            {item.subtitle}
          </View>
        )}
      />

      {/* DOT INDICATORS */}
      <View
        style={{
          position: "absolute",
          bottom: 120,
          width: "100%",
          flexDirection: "row",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {pages.map((_, i) => (
          <MotiView
            key={i}
            from={{ opacity: 0.4, scale: 0.8 }}
            animate={{ opacity: index === i ? 1 : 0.4, scale: index === i ? 1.2 : 0.8 }}
            transition={{ type: "timing", duration: 300 }}
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: "#00E5FF",
            }}
          />
        ))}
      </View>

      {/* NEXT BUTTON */}
      <TouchableOpacity
        onPress={() => {
          if (index === pages.length - 1) finishOnboarding();
          else listRef.current?.scrollToIndex({ index: index + 1 });
        }}
        style={{
          position: "absolute",
          bottom: 40,
          alignSelf: "center",
          backgroundColor: "#00E5FF",
          paddingHorizontal: 40,
          paddingVertical: 14,
          borderRadius: 30,
        }}
      >
        <MotiText
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 500 }}
          style={{
            color: "#0A0F14",
            fontWeight: "700",
            fontSize: 16,
          }}
        >
          {index === pages.length - 1 ? "Get Started" : "Next"}
        </MotiText>
      </TouchableOpacity>
    </View>
  );
}
