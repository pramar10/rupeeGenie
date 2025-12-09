import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const transactions = [
  { id: "1", title: "Zomato Order", amount: -420, date: "Today • 12:45 PM" },
  { id: "2", title: "PhonePe Cashback", amount: 50, date: "Today • 10:10 AM" },
  { id: "3", title: "Petrol Bunk", amount: -500, date: "Yesterday • 8:20 PM" },
];

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      {/* Top Greeting */}
      <Pressable onPress={() => router.back()}>
        <Text style={styles.greeting}>Hello, User 👋</Text>
      </Pressable>
      <Text style={styles.subGreeting}>Here’s your spending summary</Text>

      {/* TOTAL SPENT CARD */}
      <LinearGradient
        colors={["#00E5FF", "#00B8D9"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.totalCard}
      >
        <Text style={styles.totalLabel}>Total UPI Spend</Text>
        <Text style={styles.totalValue}>₹ 12,450</Text>
      </LinearGradient>

      {/* QUICK ACTIONS */}
      <View style={styles.quickActions}>
        <QuickButton
          icon="pricetags-outline"
          label="UPI"
          onPress={() => router.push("/upiDetect")}
        />
        {/* <QuickButton icon="add-circle-outline" label="Add" onPress={()=>router.push('/addExpense')} /> */}
        {/* <QuickButton icon="analytics-outline" label="Analytics" onPress={()=>router.push('/analytics')}/> */}
        <QuickButton
          icon="pricetags-outline"
          label="Category"
          onPress={() => router.push("/transaction")}
        />
        <QuickButton
          icon="pricetags-outline"
          label="Budget"
          onPress={() => router.push("/budget")}
        />
        <QuickButton
          icon="settings-outline"
          label="Detect"
          onPress={() => router.push("/detect")}
        />
      </View>

      {/* SECTION HEADER */}
      <Text style={styles.sectionTitle}>Recent Transactions</Text>

      {/* TRANSACTION LIST */}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => <TransactionCard item={item} />}
      />
    </View>
  );
}

// ---------------- Transaction Row -----------------

const TransactionCard = ({ item }) => {
  const amountColor = item.amount < 0 ? "#FF5252" : "#4CD964";

  return (
    <View style={styles.transactionRow}>
      <View style={styles.transactionIcon}>
        <Ionicons
          name={item.amount > 0 ? "arrow-down" : "arrow-up"}
          size={18}
          color="#00E5FF"
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.transactionTitle}>{item.title}</Text>
        <Text style={styles.transactionDate}>{item.date}</Text>
      </View>

      <Text style={[styles.transactionAmount, { color: amountColor }]}>
        {item.amount > 0 ? "+" : ""}₹{Math.abs(item.amount)}
      </Text>
    </View>
  );
};

// ---------------- Quick Action Button -----------------

const QuickButton = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.quickButton} onPress={onPress}>
    <Ionicons name={icon} size={26} color="#00E5FF" />
    <Text style={styles.quickLabel}>{label}</Text>
  </TouchableOpacity>
);

// ---------------- Styles -----------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    paddingTop: 70,
    paddingHorizontal: 24,
  },

  greeting: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "600",
  },

  subGreeting: {
    color: "#A3B5C1",
    marginBottom: 24,
  },

  totalCard: {
    width: "100%",
    borderRadius: 20,
    padding: 22,
    marginBottom: 26,
    shadowColor: "#00E5FF",
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },

  totalLabel: {
    color: "#06242E",
    fontSize: 15,
    fontWeight: "500",
  },

  totalValue: {
    color: "#06242E",
    fontSize: 34,
    fontWeight: "700",
    marginTop: 4,
  },

  quickActions: {
    flexDirection: "row",
    columnGap: 20,
    rowGap: 15,
    marginBottom: 32,
    flexWrap: "wrap",
  },

  quickButton: {
    backgroundColor: "#0F1E25",
    width: 90,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.15)",
  },

  quickLabel: {
    color: "#A3B5C1",
    fontSize: 13,
    marginTop: 6,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  transactionRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.12)",
  },

  transactionIcon: {
    backgroundColor: "rgba(0, 229, 255, 0.1)",
    height: 36,
    width: 36,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  transactionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },

  transactionDate: {
    color: "#7C8A9A",
    fontSize: 13,
    marginTop: 2,
  },

  transactionAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
});
