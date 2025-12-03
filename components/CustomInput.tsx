import { View, Text, TextInput, ViewStyle } from "react-native";
import React, { useState } from "react";
import { useAppTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

const CustomInput = ({
  left,
  right,
  containerStyle,
  placeholder,
  value,
  onChangeText,
  isPassword,
}: {
  left?: React.ReactNode;
  right?: React.ReactNode;
  containerStyle?: ViewStyle;
  placeholder: string;
  value: string;
  isPassword?: boolean;
  onChangeText: (arg: string) => void;
}) => {
  const { theme } = useAppTheme();
  const [showText, setShowText] = useState(true);

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: theme.colors.outline,
        borderRadius: 5,
        backgroundColor: theme.colors.darkOutline,
        height: 50,
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingHorizontal: 10,
        ...containerStyle,
      }}
    >
      {left && left}
      <TextInput
        style={{
          color: theme.colors.textPrimary,
          padding: 14,
          fontFamily: "InterRegular",
          width: "80%",
        }}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.outline}
        onChangeText={onChangeText}
        secureTextEntry={showText}
      />
      {isPassword && (
        <Ionicons
          name={showText ? "eye-off-outline" : "eye-outline"}
          size={24}
          color={theme.colors.outline}
          onPress={() => {
            setShowText((prev) => !prev);
          }}
        />
      )}
      {right && right}
    </View>
  );
};

export default CustomInput;
