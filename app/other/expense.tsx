import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddExpenseScreen() {
  const [amount, setAmount] = useState("");

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Add Expense</Text>

        <View style={styles.inputBox}>
          <Ionicons name="cash-outline" size={20} color="#7C8A9A" />
          <TextInput
            placeholder="Amount"
            placeholderTextColor="#7C8A9A"
            keyboardType="numeric"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="pricetag-outline" size={20} color="#7C8A9A" />
          <TextInput
            placeholder="Category (Food, Travel...)"
            placeholderTextColor="#7C8A9A"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="create-outline" size={20} color="#7C8A9A" />
          <TextInput
            placeholder="Note (Optional)"
            placeholderTextColor="#7C8A9A"
            style={styles.input}
          />
        </View>

        <TouchableOpacity>
          <LinearGradient
            colors={["#00E5FF", "#00B8D9"]}
            style={styles.addButton}
          >
            <Text style={styles.addText}>Save Expense</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 24 },
  title: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 26,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.15)",
    height: 56,
    marginBottom: 18,
  },
  input: { flex: 1, marginLeft: 10, color: "#FFF", fontSize: 15 },
  addButton: {
    height: 56,
    marginTop: 20,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  addText: {
    color: "#06242E",
    fontWeight: "700",
    fontSize: 17,
  },
});
