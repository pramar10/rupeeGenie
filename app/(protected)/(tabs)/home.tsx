import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MotiView, MotiText, AnimatePresence } from "moti";
import { Easing } from "react-native-reanimated";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import DonutChart from "@/components/DonutChart";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER CARD */}
      <MotiView
        from={{ opacity: 0, translateY: -20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 700 }}
        style={styles.headerCard}
      >
        <Text style={styles.title}>RupeeGenie</Text>

        <MotiText
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 300 }}
          style={styles.subtext}
        >
          Total Monthly Spend
        </MotiText>

        {/* <MotiText
          from={{ textValue: 0 }}
          animate={{ textValue: 42380 }}
          transition={{ duration: 1500 }}
          style={styles.amount}
        >
          {({ textValue }) => `₹${Math.floor(textValue).toLocaleString()}`}
        </MotiText> */}

        <View style={{ alignItems: "center", marginTop: 10 }}>
          <DonutChart />
        </View>
      </MotiView>

      {/* WEEKLY INSIGHT */}
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: 500, duration: 600 }}
        style={styles.infoCard}
      >
        <Ionicons name="wallet-outline" size={22} color="#6E6EF7" />
        <Text style={styles.infoText}>
          You spent 12% more on food this week
        </Text>
      </MotiView>

      {/* CATEGORY CARDS - Stagger Animation */}
      <AnimatePresence>
        <View style={styles.row}>
          {[
            { label: "Food", value: "₹14,200", icon: "restaurant" },
            { label: "Travel", value: "₹6,800", icon: "car" },
            { label: "Shopping", value: "₹7,500", icon: "bag-handle" },
          ].map((item, index) => (
            <MotiView
              key={index}
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 700 + index * 150,
                type: "timing",
                duration: 500,
              }}
              style={styles.categoryCard}
            >
              <Ionicons name={item.icon} size={26} color="#6E6EF7" />
              <Text style={styles.catLabel}>{item.label}</Text>
              <Text style={styles.catValue}>{item.value}</Text>
            </MotiView>
          ))}
        </View>
      </AnimatePresence>

      {/* TRANSACTIONS */}
      <MotiView
        from={{ opacity: 0, translateY: 40 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay: 1100, duration: 600 }}
        style={styles.transactionCard}
      >
        <Text style={styles.sectionTitle}>Recent Transactions</Text>

        {[
          { name: "Pizza Hut", category: "Food", amount: "₹540" },
          { name: "Amazon", category: "Shopping", amount: "₹1,299" },
          { name: "Indian Oil", category: "Fuel", amount: "₹780" },
        ].map((t, i) => (
          <MotiView
            key={i}
            from={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{
              delay: 1200 + i * 150,
              duration: 500,
              easing: Easing.out(Easing.exp),
            }}
            style={styles.transactionRow}
          >
            <View>
              <Text style={styles.txnTitle}>{t.name}</Text>
              <Text style={styles.txnCategory}>{t.category}</Text>
            </View>
            <Text style={styles.txnAmount}>{t.amount}</Text>
          </MotiView>
        ))}
      </MotiView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0A0F14" },

  headerCard: {
    backgroundColor: "#6E6EF7",
    padding: 20,
    borderRadius: 20,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "700" },
  subtext: { color: "#E8E8FF", marginTop: 10 },
  amount: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 10,
  },

  infoCard: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  infoText: { color: "#444", fontSize: 15 },

  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },

  categoryCard: {
    backgroundColor: "#fff",
    width: "30%",
    padding: 15,
    borderRadius: 16,
    alignItems: "center",
  },
  catLabel: { marginTop: 8, fontSize: 14 },
  catValue: { marginTop: 4, fontSize: 16, fontWeight: "bold" },

  transactionCard: {
    marginTop: 25,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700" },
  transactionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  txnTitle: { fontSize: 15, fontWeight: "600" },
  txnCategory: { color: "#888", marginTop: 2 },
  txnAmount: { fontSize: 16, fontWeight: "600" },
});
