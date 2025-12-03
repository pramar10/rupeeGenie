import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function UPIDetectionScreen() {
  const [progressStep, setProgressStep] = useState(0);

  const steps = [
    "Reading SMS messages…",
    "Detecting UPI transactions…",
    "Extracting merchant info…",
    "Calculating amounts…",
    "Categorizing expenses…",
  ];

  const detected = [
    { id: "1", merchant: "Zomato", amount: 420, time: "Today 1:43 PM" },
    {
      id: "2",
      merchant: "PhonePe Cashback",
      amount: -20,
      time: "Today 12:20 PM",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgressStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1300);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>UPI Auto-Detection</Text>
      <Text style={styles.subtitle}>Scanning SMS for recent UPI payments</Text>

      {/* SCAN PROGRESS CARD */}
      <View style={styles.scanCard}>
        <ActivityIndicator size="large" color="#00E5FF" />
        <Text style={styles.scanText}>{steps[progressStep]}</Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((progressStep + 1) / steps.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      <Text style={styles.section}>Detected Transactions</Text>

      <FlatList
        data={detected}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Ionicons
              name={item.amount > 0 ? "arrow-down" : "arrow-up"}
              size={20}
              color="#00E5FF"
            />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.merchant}>{item.merchant}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text
              style={[
                styles.amount,
                { color: item.amount < 0 ? "#FF5252" : "#4CD964" },
              ]}
            >
              {item.amount > 0 ? "+" : "-"}₹{Math.abs(item.amount)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 24 },
  title: { color: "#FFF", fontSize: 28, fontWeight: "700" },
  subtitle: { color: "#A3B5C1", marginBottom: 20 },

  scanCard: {
    backgroundColor: "#0F1E25",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
    marginBottom: 30,
  },

  scanText: {
    color: "#00E5FF",
    fontSize: 16,
    marginTop: 16,
    marginBottom: 10,
  },

  progressBar: {
    width: "100%",
    height: 6,
    backgroundColor: "#1E2C33",
    borderRadius: 3,
    marginTop: 8,
  },

  progressFill: {
    backgroundColor: "#00E5FF",
    height: 6,
    borderRadius: 3,
  },

  section: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 14,
  },

  row: {
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.1)",
  },

  merchant: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  time: { color: "#7C8A9A", fontSize: 13 },
  amount: { fontSize: 16, fontWeight: "700" },
});
