import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import Animated, {
  SlideInUp,
  SlideOutDown,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";

const CATEGORIES = [
  { id: "1", label: "Food", icon: "fast-food-outline" },
  { id: "2", label: "Travel", icon: "car-outline" },
  { id: "3", label: "Shopping", icon: "cart-outline" },
  { id: "4", label: "Bills", icon: "receipt-outline" },
  { id: "5", label: "Fuel", icon: "flame-outline" },
  { id: "6", label: "Other", icon: "ellipse-outline" },
];

export default function AddTransaction({saveHandler}) {
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [selectedCat, setSelectedCat] = useState("");

  return (
    <View style={styles.wrapper}>
      {/* Overlay */}
      <View style={styles.overlay} />

      {/* Bottom Sheet */}
      <View
        style={styles.sheet}
      >
        <Text style={styles.title}>Add Transaction</Text>
        {/* Amount */}
        <View style={styles.inputBox}>
          <Ionicons name="cash-outline" size={20} color="#00E5FF" />
          <TextInput
            placeholder="Enter amount"
            placeholderTextColor="#7C8A9A"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            style={styles.input}
          />
        </View>

        {/* Merchant */}
        <View style={styles.inputBox}>
          <Ionicons name="storefront-outline" size={20} color="#00E5FF" />
          <TextInput
            placeholder="Merchant / Note"
            placeholderTextColor="#7C8A9A"
            value={merchant}
            onChangeText={setMerchant}
            style={styles.input}
          />
        </View>

        {/* Category */}
        <Text style={styles.sectionTitle}>Category</Text>
        <FlatList
          data={CATEGORIES}
          numColumns={3}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedCat(item.label)}
              style={[
                styles.catCard,
                selectedCat === item.label && styles.catCardActive,
              ]}
            >
              <Ionicons
                name={item.icon}
                size={24}
                color={selectedCat === item.label ? "#0A0F14" : "#00E5FF"}
              />
              <Text
                style={[
                  styles.catLabel,
                  selectedCat === item.label && { color: "#0A0F14" },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* Submit */}
        <TouchableOpacity style={styles.submitBtn} onPress={saveHandler}>
          <Text style={styles.submitText}>Save Transaction</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "transparent",
    justifyContent: "flex-end",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
  },

  sheet: {
    backgroundColor: "#0F1E25",
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0A0F14",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
    marginBottom: 16,
  },
  input: {
    marginLeft: 10,
    color: "#FFFFFF",
    flex: 1,
  },

  sectionTitle: {
    color: "#A3B5C1",
    fontSize: 14,
    marginBottom: 12,
    marginTop: 10,
  },

  catCard: {
    flex: 1,
    backgroundColor: "#0A0F14",
    alignItems: "center",
    paddingVertical: 16,
    margin: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },
  catCardActive: {
    backgroundColor: "#00E5FF",
    borderColor: "#00E5FF",
  },
  catLabel: {
    color: "#00E5FF",
    marginTop: 6,
    fontWeight: "600",
  },

  submitBtn: {
    backgroundColor: "#00E5FF",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  submitText: {
    color: "#0A0F14",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});