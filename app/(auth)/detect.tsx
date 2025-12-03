import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUPIDetector } from "@/hooks/useUpiDetector";

export default function UPIDetectionScreen() {
  const { loading, initialMessages, liveMessages } = useUPIDetector();
  const allMessages = [...liveMessages, ...initialMessages];
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Scanning UPI Messages</Text>

      {loading && <Text style={styles.loading}>Scanning SMS…</Text>}

      {!loading && (
        <FlatList
          data={allMessages}
          keyExtractor={(i, idx) => idx.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Ionicons
                name={item?.type === "CREDIT" ? "arrow-down" : "arrow-up"}
                size={20}
                color={item?.type === "CREDIT" ? "#f03e3e" : "#40c057"}
              />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.merchant}>
                  {item?.type === "CREDIT" ? "To" : "From"}{" "}
                  {item.merchant || "Unknown"}
                </Text>
                <Text style={styles.time}>
                  ₹{item.amount} {item.upiId}
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 24 },
  title: { color: "#FFF", fontSize: 26, fontWeight: "700" },
  loading: { color: "#A3B5C1", marginTop: 20 },
  row: {
    backgroundColor: "#0F1E25",
    padding: 16,
    marginTop: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  merchant: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  time: { color: "#7C8A9A", fontSize: 13, marginTop: 2 },
});
