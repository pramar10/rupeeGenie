import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { MotiView } from "moti";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/slices/authSlices";
import { router } from "expo-router";
import { clearTokens, getUser } from "@/utils/secureStorage";
import { LoginUser } from "@/redux/types";

const AppSettings = () => {
  const [sms, setSms] = useState(true);
  const [notify, setNotify] = useState(true);
  const [email, setEmail] = useState(false);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<LoginUser>();

  useEffect(() => {
    async function getLocalUserData() {
      const res = await getUser();
      setUserData(res);
    }
    getLocalUserData();
  }, []);
  const logoutUserHandler = async () => {
    try {
      setLoading(true);
      await dispatch(logout());
      clearTokens();
      router.push("/login");
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* ACCOUNT INFO */}
      <MotiView
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 600 }}
        style={styles.section}
      >
        <Text style={styles.sectionTitle}>Account</Text>

        <View style={styles.row}>
          <Ionicons name='person-circle-outline' size={28} color='#00E5FF' />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.label}>{userData?.name}</Text>
            <Text style={styles.subLabel}>{userData?.phone}</Text>
          </View>
        </View>
      </MotiView>

      {/* PERMISSIONS */}
      <MotiView
        from={{ opacity: 0, translateY: -25 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 700 }}
        style={styles.section}
      >
        <Text style={styles.sectionTitle}>Permissions</Text>

        <View style={styles.settingRow}>
          <Text style={styles.label}>SMS Access</Text>
          <Switch
            value={sms}
            onValueChange={setSms}
            thumbColor='#00E5FF'
            trackColor={{ true: "#003E45", false: "#222" }}
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={styles.label}>Notifications</Text>
          <Switch
            value={notify}
            onValueChange={setNotify}
            thumbColor='#00E5FF'
            trackColor={{ true: "#003E45", false: "#222" }}
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={styles.label}>Email Updates</Text>
          <Switch
            value={email}
            onValueChange={setEmail}
            thumbColor='#00E5FF'
            trackColor={{ true: "#003E45", false: "#222" }}
          />
        </View>
      </MotiView>

      {/* LOGOUT */}
      <MotiView
        from={{ opacity: 0, translateY: -15 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: 200 }}
      >
        <TouchableOpacity
          style={styles.logoutBtn}
          onPressOut={logoutUserHandler}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size='small' color='#FF6B6B' />
          ) : (
            <>
              <Ionicons name='log-out-outline' size={20} color='#FF6B6B' />
              <Text style={styles.logoutText}>Logout</Text>
            </>
          )}
        </TouchableOpacity>
      </MotiView>
      <MotiView
        from={{ opacity: 0, translateY: -10 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: 350 }}
      >
        <Text style={styles.version}>RupeeGenie v1.0.0</Text>
      </MotiView>
    </SafeAreaView>
  );
};

export default AppSettings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    padding: 20,
  },
  section: {
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.12)",
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#00E5FF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  subLabel: {
    color: "#7C8A9A",
    fontSize: 13,
    marginTop: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,229,255,0.12)",
  },

  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    backgroundColor: "#1A242C",
    paddingVertical: 14,
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,0,0,0.3)",
  },
  logoutText: {
    color: "#FF6B6B",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  version: {
    color: "#7C8A9A",
    textAlign: "center",
    marginTop: 20,
    fontSize: 12,
  },
});
