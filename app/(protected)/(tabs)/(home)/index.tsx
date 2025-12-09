import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MotiView, MotiText, AnimatePresence } from "moti";
import { Easing } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import DonutChart from "@/components/DonutChart";
import { SafeAreaView } from "react-native-safe-area-context";
import ModalWrapper from "../../modals/ModalWrapper";
import AddTransaction from "../../modals/AddTransaction";

export default function HomeScreen() {
  const [showAdd, setShowAdd] = useState(false);
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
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
        <Ionicons name='wallet-outline' size={22} color='#00E5FF' />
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
              <Ionicons name={item.icon} size={26} color='#00E5FF' />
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
      <TouchableOpacity style={styles.fab} onPress={() => {
        // router.push('/screens/home/BudgetScreen')
        setShowAdd(true)
        }}>
        <Ionicons name='add' size={32} color='#0A0F14' />
      </TouchableOpacity>
      {showAdd && (
        <ModalWrapper openModal={showAdd} closeHandler={()=>setShowAdd(false )} >
          <AddTransaction
           saveHandler={()=>setShowAdd(false)}
          />
        </ModalWrapper>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0A0F14" },

  headerCard: {
    backgroundColor: "#0F1E25",
    padding: 20,
    borderRadius: 20,
    borderColor: "rgba(0,229,255,0.2)",
    borderWidth: 1,
  },
  title: { color: "#00E5FF", fontSize: 22, fontWeight: "700" },
  subtext: { color: "#A3B5C1", marginTop: 10 },
  amount: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 10,
  },

  infoCard: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#0F1E25",
    borderRadius: 16,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  infoText: { color: "#A3B5C1", fontSize: 15 },

  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },

  categoryCard: {
    backgroundColor: "#0F1E25",
    width: "30%",
    padding: 15,
    borderRadius: 16,
    alignItems: "center",
  },
  catLabel: { marginTop: 8, fontSize: 14, color: "#A3B5C1" },
  catValue: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: "bold",
    color: "#00E5FF",
  },

  transactionCard: {
    marginTop: 25,
    backgroundColor: "#0F1E25",
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#00E5FF" },
  transactionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  txnTitle: { fontSize: 15, fontWeight: "600", color: "#FFF" },
  txnCategory: { color: "#7C8A9A", marginTop: 2 },
  txnAmount: { fontSize: 16, fontWeight: "600", color: "#00E5FF" },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#00E5FF",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#00E5FF",
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },
});
