import { View, Text, Pressable } from "react-native";
import React from "react";
import { useAppTheme } from "@/context/ThemeContext";

const CustomButton = ({ text }) => {
  const { theme } = useAppTheme();

  return (
    <Pressable
      style={{
        backgroundColor: theme.colors.buttonBg,
        paddingVertical: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 20,
      }}
    >
      <Text
        style={{
          color: theme.colors.textPrimary,
          fontFamily: "InterMedium",
          fontSize: 18,
        }}
      >
        {text}
      </Text>
    </Pressable>
  );
};

export default CustomButton;
