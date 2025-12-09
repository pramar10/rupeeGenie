import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const TransactionDetails = () => {
  const amount = 420;
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [count, setCount] = useState(0);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: amount,
      duration: 1200,
      useNativeDriver: false,
    }).start();

    animatedValue.addListener((v) => {
      setCount(Math.floor(v.value));
    });

    return () => animatedValue.removeAllListeners();
  }, []);

  return (
    <SafeAreaView style={{flex:1}} edges={[]}>
      <ScrollView style={styles.container}>
        {/* Amount */}
        <View style={styles.amountWrapper}>
          <Text style={styles.currency}>₹</Text>
          <Animated.Text style={styles.amountText}>{count}</Animated.Text>
        </View>

        {/* Category */}
        <View style={styles.categoryTag}>
          <Ionicons name='fast-food-outline' size={18} color='#00E5FF' />
          <Text style={styles.categoryText}>Food</Text>
        </View>

        {/* Merchant Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Merchant</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>Zomato</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>UPI ID</Text>
            <Text style={styles.value}>zomato@hdfcbank</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>13 Dec 2025, 7:12 PM</Text>
          </View>
        </View>

        {/* AI Recommendation */}
        <View style={styles.aiCard}>
          <Ionicons name='sparkles-outline' size={22} color='#00E5FF' />
          <Text style={styles.aiText}>
            This looks like a food delivery.{"\n"}Want to categorize as{" "}
            <Text style={{ color: "#00E5FF", fontWeight: "700" }}>Food</Text>?
          </Text>
        </View>

        {/* Edit Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name='create-outline' size={20} color='#00E5FF' />
            <Text style={styles.editText}>Edit Category</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.editButton}>
            <Ionicons name='receipt-outline' size={20} color='#00E5FF' />
            <Text style={styles.editText}>Add Notes</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.bottomSheetTrigger}>
          <Text style={styles.bottomSheetText}>Open Actions</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransactionDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  amountWrapper: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginBottom: 20,
  },
  currency: {
    fontSize: 32,
    color: "#00E5FF",
    marginRight: 6,
  },
  amountText: {
    fontSize: 52,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  categoryTag: {
    flexDirection: "row",
    alignSelf: "center",
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: "rgba(0,229,255,0.12)",
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  categoryText: {
    color: "#00E5FF",
    marginLeft: 6,
    fontSize: 15,
    fontWeight: "600",
  },
  section: {
    backgroundColor: "#0F1E25",
    padding: 18,
    borderRadius: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.12)",
  },
  sectionTitle: {
    color: "#00E5FF",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: {
    color: "#7C8A9A",
    fontSize: 14,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  aiCard: {
    flexDirection: "row",
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
    marginBottom: 20,
  },
  aiText: {
    color: "#A3B5C1",
    marginLeft: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F1E25",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.12)",
  },
  editText: {
    color: "#00E5FF",
    marginLeft: 6,
    fontWeight: "600",
  },
  bottomSheetTrigger: {
    alignSelf: "center",
    marginBottom: 50,
  },
  bottomSheetText: {
    color: "#00E5FF",
    fontWeight: "700",
    fontSize: 16,
  },
});
