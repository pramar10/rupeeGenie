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
import { MotiView } from "moti";
import { GoogleIcon } from "@/assets/images";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import { loginUser } from "@/redux/actions/loginUser";
import { Toast } from "toastify-react-native";

export default function LoginScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  return (
    <SafeAreaView style={styles.container} edges={["bottom", "top"]}>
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
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name='mail-outline' size={20} color='#7C8A9A' />
            <TextInput
              placeholder='Phone'
              placeholderTextColor='#7C8A9A'
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
            />
          </View>
        </MotiView>
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
        >
          <View style={styles.inputContainer}>
            <Ionicons name='lock-closed-outline' size={20} color='#7C8A9A' />
            <TextInput
              secureTextEntry={!passwordVisible}
              placeholder='Password'
              placeholderTextColor='#7C8A9A'
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Ionicons
                name={passwordVisible ? "eye" : "eye-off-outline"}
                size={20}
                color='#7C8A9A'
              />
            </TouchableOpacity>
          </View>
        </MotiView>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotWrapper}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
        {/* Google Login */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 400 }}
        >
          <TouchableOpacity
            style={{ width: "100%" }}
            onPress={async () => {
              if (isLoading) return; // Prevent double press
              setIsLoading(true);
              try {
                const res = await dispatch(loginUser({ phone, password }));
                if (loginUser.fulfilled.match(res)) {
                  router.push("/(protected)/(tabs)/(home)");
                }
                if (loginUser.rejected.match(res)) {
                  Toast.error("Login Failed")
                }
              } catch (err) {
                console.log("Login Failed:", err);
              } finally {
                setIsLoading(false);
              }
            }}
          >
            <LinearGradient
              colors={["#00E5FF", "#00B8D9"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.loginButton}
            >
              {isLoading ? (
                <MotiView
                  style={{ flexDirection: "row", gap: 6 }}
                  from={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ type: "timing", duration: 300 }}
                >
                  {[0, 1, 2].map((i) => (
                    <MotiView
                      key={i}
                      from={{ scale: 0.5, opacity: 0.4 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "timing",
                        duration: 500,
                        loop: true,
                        delay: i * 150,
                      }}
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: "#fff",
                      }}
                    />
                  ))}
                </MotiView>
              ) : (
                <Text style={styles.loginText}>Log In</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </MotiView>

        {/* Divider */}
        <View style={styles.dividerWrapper}>
          <View style={styles.divider} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.divider} />
        </View>

        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 450 }}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() => {}}
            activeOpacity={0.8}
          >
            <GoogleIcon width={22} height={22} />
            <Text style={styles.text}>Continue with Google</Text>
          </TouchableOpacity>
        </MotiView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{"Don't have an account? "}</Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </MotiView>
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
