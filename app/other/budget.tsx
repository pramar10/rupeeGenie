import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const categories = [
  { title: "Food", spent: 4200, limit: 8000, color: "#00E5FF" },
  { title: "Fuel", spent: 1500, limit: 3000, color: "#00B8D9" },
  { title: "Shopping", spent: 2100, limit: 5000, color: "#48C0C2" },
];

export default function BudgetScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Budget</Text>

      {/* TOTAL BUDGET CARD */}
      <LinearGradient colors={["#00E5FF", "#00B8D9"]} style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Budget</Text>
        <Text style={styles.totalValue}>₹ 25,000</Text>
        <Text style={styles.spentText}>Used: ₹12,450 (50%)</Text>
      </LinearGradient>

      {/* CATEGORY BUDGETS */}
      {categories.map((c, idx) => {
        const pct = (c.spent / c.limit) * 100;

        return (
          <View key={idx} style={styles.catCard}>
            <Text style={styles.catTitle}>{c.title}</Text>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${pct}%`, backgroundColor: c.color },
                ]}
              />
            </View>
            <Text style={styles.catAmount}>
              ₹{c.spent} / ₹{c.limit}
            </Text>
          </View>
        );
      })}

      {/* ADD CATEGORY */}
      <View style={styles.addButton}>
        <Text style={styles.addText}>+ Add Category Budget</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 24 },
  title: { color: "#FFF", fontSize: 28, fontWeight: "700", marginBottom: 20 },

  totalCard: {
    padding: 22,
    borderRadius: 20,
    marginBottom: 28,
  },

  totalLabel: { color: "#06242E", fontSize: 15 },
  totalValue: { color: "#06242E", fontSize: 34, fontWeight: "800" },
  spentText: { color: "#06242E", marginTop: 6 },

  catCard: {
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },

  catTitle: { color: "#FFF", fontSize: 17, fontWeight: "600" },

  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#1E2C33",
    borderRadius: 4,
    marginTop: 10,
  },

  progressFill: {
    height: 8,
    borderRadius: 4,
  },

  catAmount: { color: "#A3B5C1", marginTop: 6, fontSize: 13 },

  addButton: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#0F1E25",
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },

  addText: { color: "#00E5FF", textAlign: "center", fontSize: 16 },
});
