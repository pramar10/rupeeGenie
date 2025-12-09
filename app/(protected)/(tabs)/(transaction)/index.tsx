import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Pressable,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const FILTERS = ["Today", "Week", "Month"];

const dummyData = [
  { id: "1", title: "Zomato", amount: "-₹420", category: "Food" },
  { id: "2", title: "Uber", amount: "-₹199", category: "Travel" },
  { id: "3", title: "Salary", amount: "+₹45,000", category: "Income" },
  { id: "4", title: "Myntra", amount: "-₹899", category: "Shopping" },
  { id: "10", title: "Zomato", amount: "-₹420", category: "Food" },
  { id: "20", title: "Uber", amount: "-₹199", category: "Travel" },
  { id: "30", title: "Salary", amount: "+₹45,000", category: "Income" },
  { id: "40", title: "Myntra", amount: "-₹899", category: "Shopping" },
];

const Transactions = () => {
  const [active, setActive] = useState("Today");
  const [search, setSearch] = useState("");

  const filteredList = dummyData.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      
      {/* Sticky Filter Bar */}
      <View style={styles.filterBar}>
        {FILTERS.map((f) => (
          <TouchableOpacity key={f} onPress={() => setActive(f)}>
            <Text style={[styles.filterText, active === f && styles.activeFilter]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#7C8A9A" />
        <TextInput
          placeholder="Search transactions"
          placeholderTextColor="#7C8A9A"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Transaction List */}
      <FlatList
        data={filteredList}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeIn.delay(index * 100)}
            style={styles.card}
          >
            <Pressable onPress={()=>router.push('/transactions/transactionDetails')}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.category}>{item.category}</Text>
            </Pressable>
            <Text style={[styles.amount, item.amount.startsWith("+") && styles.income]}>
              {item.amount}
            </Text>
          </Animated.View>
        )}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

export default Transactions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    paddingHorizontal: 20,
  },
  filterBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 16,
    backgroundColor: "#0A0F14",
  },
  filterText: {
    color: "#7C8A9A",
    fontSize: 16,
  },
  activeFilter: {
    color: "#00E5FF",
    fontWeight: "700",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },
  searchInput: {
    marginLeft: 10,
    color: "#FFFFFF",
    flex: 1,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.12)",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  category: {
    color: "#7C8A9A",
    fontSize: 12,
    marginTop: 3,
  },
  amount: {
    color: "#00E5FF",
    fontSize: 16,
    fontWeight: "600",
  },
  income: {
    color: "#5CFF8F",
  },
});