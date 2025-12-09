import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { MotiView } from "moti";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import api from "@/api/axiosInstance";
import { loginUser } from "@/redux/actions/loginUser";
import  { Toast } from 'toastify-react-native'
import { REGISTER } from "@/redux/endpoints";

export default function SignupScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const registerHandler = async () => {
    if (isLoading) return;
    if (!fullName.trim() || !phone.trim() || !email.trim() || !password.trim()) {
        Toast.warn("Missing details,Please fill all the fields.");
        return;
    }
    if (password !== confirmPassword) {
      Toast.warn("Password mismatch,Password and Confirm Password must match.");
      return;
    }
    try {
      setIsLoading(true);
      await api.post(REGISTER, {
        name: fullName,
        phone,
        email,
        password,
      });
      await dispatch(loginUser({ phone, password }))
      router.replace("/(protected)/(tabs)/(home)");
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Registration failed. Please try again.";
      Toast.error("Error", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 700 }}
      >
        <View style={styles.logoWrapper}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={{ width: 180, height: 180, resizeMode: "contain" }}
          />
        </View>
        {/* Header */}
        <Text style={styles.title}>Register</Text>
        {/* Full Name */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#7C8A9A" />
            <TextInput
              placeholder="Full Name"
              placeholderTextColor="#7C8A9A"
              style={styles.input}
              value={fullName}
              onChangeText={setFullName}
            />
          </View>
        </MotiView>

        {/* Phone */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={20} color="#7C8A9A" />
            <TextInput
              placeholder="Phone"
              placeholderTextColor="#7C8A9A"
              style={styles.input}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>
        </MotiView>

        {/* Email */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#7C8A9A" />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#7C8A9A"
              style={styles.input}
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </MotiView>

        {/* Password */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#7C8A9A" />
            <TextInput
              placeholder="Password"
              secureTextEntry={!passwordVisible}
              placeholderTextColor="#7C8A9A"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
              <Ionicons
                name={passwordVisible ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#7C8A9A"
              />
            </TouchableOpacity>
          </View>
        </MotiView>

        {/* Confirm Password */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 150 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#7C8A9A" />
            <TextInput
              placeholder="Confirm Password"
              secureTextEntry={!confirmVisible}
              placeholderTextColor="#7C8A9A"
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setConfirmVisible(!confirmVisible)}>
              <Ionicons
                name={confirmVisible ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#7C8A9A"
              />
            </TouchableOpacity>
          </View>
        </MotiView>

        {/* Sign Up button */}
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 350 }}
        >
          <TouchableOpacity style={{ width: "100%" }} onPress={registerHandler}>
            <LinearGradient
              colors={["#00E5FF", "#00B8D9"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.signUpButton}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="#0A0F14" />
              ) : (
                <Text style={styles.signUpText}>Sign Up</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </MotiView>

        {/* Footer */}
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 500 }}
        >
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </MotiView>
      </MotiView>
    </View>
  );
}

// ---------------- STYLES ----------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    paddingHorizontal: 28,
    paddingTop: 80,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 32,
  },
  logoWrapper: {
    alignItems: "center",
    marginBottom: -20,
  },
  subtitle: {
    color: "#A3B5C1",
    textAlign: "center",
    marginBottom: 32,
    marginTop: 6,
    fontSize: 15,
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
    marginBottom: 18,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: "#FFFFFF",
    fontSize: 15,
  },

  signUpButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: 20,
    marginBottom: 26,
  },

  signUpText: {
    color: "#0A0F14",
    fontWeight: "600",
    fontSize: 17,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },

  footerText: {
    color: "#7C8A9A",
  },

  loginText: {
    color: "#00E5FF",
    fontWeight: "600",
  },
});
