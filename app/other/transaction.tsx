import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const data = [
  { id: "1", name: "Swiggy", amount: -320, time: "12:45 PM" },
  { id: "2", name: "GPay Cashback", amount: +20, time: "11:12 AM" },
  { id: "3", name: "Electricity Bill", amount: -900, time: "9:20 AM" },
];

export default function TransactionsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>UPI Transactions</Text>

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons
                name={item.amount > 0 ? "arrow-down" : "arrow-up"}
                size={22}
                color="#00E5FF"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>

            <Text
              style={[
                styles.amount,
                { color: item.amount < 0 ? "#FF5252" : "#4CD964" },
              ]}
            >
              {item.amount > 0 ? "+" : ""}₹{Math.abs(item.amount)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 20 },
  title: { color: "#FFF", fontSize: 28, fontWeight: "700", marginBottom: 20 },
  row: {
    backgroundColor: "#0F1E25",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0,229,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  name: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  time: { color: "#7C8A9A", fontSize: 13, marginTop: 2 },
  amount: { fontSize: 16, fontWeight: "700" },
});
