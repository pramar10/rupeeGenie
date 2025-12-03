import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import GoogleLogo from "../../assets/images/google-logo.svg";

export default function LoginScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
      <View style={styles.logoWrapper}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={{ width: 180, height: 180, resizeMode: "contain" }}
        />
      </View>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>
      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={20} color="#7C8A9A" />
        <TextInput
          placeholder="Email"
          placeholderTextColor="#7C8A9A"
          style={styles.input}
        />
      </View>
      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={20} color="#7C8A9A" />
        <TextInput
          secureTextEntry={!passwordVisible}
          placeholder="Password"
          placeholderTextColor="#7C8A9A"
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
          <Ionicons
            name={passwordVisible ? "eye" : "eye-off-outline"}
            size={20}
            color="#7C8A9A"
          />
        </TouchableOpacity>
      </View>

      {/* Forgot Password */}
      <TouchableOpacity style={styles.forgotWrapper}>
        <Text style={styles.forgotText}>Forgot password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        style={{ width: "100%" }}
        onPress={() => router.push("/home")}
      >
        <LinearGradient
          colors={["#00E5FF", "#00B8D9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.loginButton}
        >
          <Text style={styles.loginText}>Log In</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.dividerWrapper}>
        <View style={styles.divider} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.divider} />
      </View>

      {/* Google Login */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => {}}
        activeOpacity={0.8}
      >
        <GoogleLogo width={22} height={22} />
        <Text style={styles.text}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>{"Don't have an account? "}</Text>
        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ----------------- Styles -------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    paddingHorizontal: 28,
  },

  logoWrapper: {
    alignItems: "center",
    marginBottom: -20,
  },

  logoCircle: {
    height: 90,
    width: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#00E5FF",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0F1E25",
  },

  title: {
    fontSize: 28,
    fontWeight: "600",
    textAlign: "center",
    color: "#FFFFFF",
  },

  subtitle: {
    color: "#A3B5C1",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 6,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    backgroundColor: "#0F1E25",
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.15)",
    height: 56,
    marginBottom: 16,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: "#FFFFFF",
    fontSize: 15,
  },

  forgotWrapper: {
    alignSelf: "flex-end",
    marginBottom: 20,
  },

  forgotText: {
    color: "#00E5FF",
    fontSize: 14,
  },

  loginButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginBottom: 26,
  },

  loginText: {
    color: "#0A0F14",
    fontWeight: "600",
    fontSize: 17,
  },

  dividerWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 26,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#1F2A30",
  },

  orText: {
    marginHorizontal: 14,
    color: "#7C8A9A",
  },

  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1D2A33",
  },

  googleIcon: {
    height: 20,
    width: 20,
    marginHorizontal: 14,
  },

  googleText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 26,
  },

  footerText: {
    color: "#7C8A9A",
  },

  signUpText: {
    color: "#00E5FF",
    fontWeight: "600",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    borderRadius: 14,
    gap: 50,
    height: 56,
    width: "100%",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.10)",
    paddingHorizontal: 18,
  },

  icon: {
    width: 22,
    height: 22,
    marginRight: 14,
  },

  text: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
});
