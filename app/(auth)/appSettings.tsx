import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const AppSettingsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <SettingRow icon="person-circle-outline" label="Profile" />
      <SettingRow icon="wallet-outline" label="UPI Accounts" />
      <SettingRow icon="notifications-outline" label="Notifications" />
      <SettingRow icon="shield-checkmark-outline" label="Privacy & Security" />

      <View style={styles.switchRow}>
        <Ionicons name="moon-outline" size={20} color="#00E5FF" />
        <Text style={styles.switchLabel}>Dark Theme</Text>
        <Switch
          value={true}
          thumbColor="#00E5FF"
          trackColor={{ true: "#113641" }}
        />
      </View>

      <SettingRow icon="language-outline" label="App Language" />

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.version}>RupeeGenie v1.0.0</Text>
    </SafeAreaView>
  );
};

function SettingRow({ icon, label }) {
  return (
    <TouchableOpacity style={styles.row}>
      <Ionicons name={icon} size={22} color="#00E5FF" />
      <Text style={styles.label}>{label}</Text>
      <Ionicons name="chevron-forward" size={20} color="#7C8A9A" />
    </TouchableOpacity>
  );
}
export default AppSettingsScreen;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 24 },
  title: { color: "#FFF", fontSize: 28, fontWeight: "700", marginBottom: 22 },

  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },

  label: {
    flex: 1,
    color: "#FFF",
    fontSize: 16,
    marginLeft: 12,
  },

  switchRow: {
    flexDirection: "row",
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
    alignItems: "center",
  },

  switchLabel: {
    flex: 1,
    color: "#FFF",
    fontSize: 16,
    marginLeft: 12,
  },

  logout: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#240C0C",
  },

  logoutText: { color: "#FF5252", textAlign: "center", fontSize: 16 },

  version: {
    color: "#7C8A9A",
    textAlign: "center",
    marginTop: 20,
    fontSize: 12,
  },
});
