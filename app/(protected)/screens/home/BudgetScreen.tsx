import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { MotiView } from "moti";
import { LinearGradient } from "expo-linear-gradient";
import Slider from "@react-native-community/slider";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BudgetsScreen() {
  const [budgets, setBudgets] = useState([
    { id: 1, category: "Food", limit: 5000, spent: 3200 },
    { id: 2, category: "Travel", limit: 3000, spent: 1800 },
    { id: 3, category: "Shopping", limit: 7000, spent: 6500 },
    { id: 4, category: "Bills", limit: 4000, spent: 1200 },
  ]);

  const updateLimit = (id, newLimit) => {
    setBudgets(prev =>
      prev.map(b => (b.id === id ? { ...b, limit: newLimit } : b))
    );
  };

  return (
    <SafeAreaView style={{flex:1}}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>Monthly Budgets</Text>

      {budgets.map((b, index) => {
        const percent = Math.min((b.spent / b.limit) * 100, 100);
        const isOver = b.spent > b.limit;

        return (
          <MotiView
            key={b.id}
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 150 }}
            style={styles.card}
          >
            <View style={styles.row}>
              <Text style={styles.category}>{b.category}</Text>
              <Text style={styles.amount}>
                ₹{b.spent} / ₹{b.limit}
              </Text>
            </View>

            {/* PROGRESS BAR */}
            <View style={styles.progressBackground}>
              <LinearGradient
                colors={["#00E5FF", "#007A99"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressFill, { width: `${percent}%` }]}
              />
            </View>

            {/* ALERT */}
            {isOver && (
              <Text style={styles.alertText}>
                ⚠ You exceeded your {b.category} budget!
              </Text>
            )}

            {/* SLIDER */}
            <Text style={styles.sliderLabel}>Adjust Budget</Text>
            <Slider
              minimumValue={1000}
              maximumValue={20000}
              step={500}
              value={b.limit}
              onValueChange={(val) => updateLimit(b.id, val)}
              minimumTrackTintColor="#00E5FF"
              thumbTintColor="#00E5FF"
            />
          </MotiView>
        );
      })}
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    padding: 20,
  },
  heading: {
    color: "#00E5FF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.18)",
    marginBottom: 22,
  },
  category: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  amount: {
    color: "#A3B5C1",
    fontSize: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  progressBackground: {
    height: 10,
    backgroundColor: "#1A2A33",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  alertText: {
    color: "#FF6B6B",
    marginTop: 4,
    marginBottom: 10,
    fontSize: 13,
  },
  sliderLabel: {
    color: "#A3B5C1",
    marginBottom: 6,
    marginTop: 4,
    fontSize: 13,
  },
});