import React from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { LineChart, PieChart } from "react-native-chart-kit";
import { SafeAreaView } from "react-native-safe-area-context";

const screenWidth = Dimensions.get("window").width - 40;

export default function AnalyticsScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Analytics</Text>

        {/* LINE CHART */}
        <Text style={styles.sectionTitle}>Monthly Spending</Text>
        <LineChart
          data={{
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{ data: [1200, 1600, 1500, 1800, 2200, 2100] }],
          }}
          width={screenWidth}
          height={220}
          yAxisLabel="₹"
          chartConfig={{
            backgroundGradientFrom: "#0A0F14",
            backgroundGradientTo: "#0A0F14",
            color: () => "#00E5FF",
            labelColor: () => "#A3B5C1",
          }}
          style={styles.chart}
        />

        {/* PIE CHART */}
        <Text style={styles.sectionTitle}>Category Split</Text>
        <PieChart
          data={[
            {
              name: "Food",
              population: 4000,
              color: "#00E5FF",
              legendFontColor: "#FFFFFF",
              legendFontSize: 14,
            },
            {
              name: "Fuel",
              population: 2000,
              color: "#820555",
              legendFontColor: "#FFFFFF",
              legendFontSize: 14,
            },
            {
              name: "Shopping",
              population: 1500,
              color: "#F8DF64",
              legendFontColor: "#FFFFFF",
              legendFontSize: 14,
            },
            {
              name: "Travel",
              population: 1500,
              color: "#E00087",
              legendFontColor: "#FFFFFF",
              legendFontSize: 14,
            },
          ]}
          width={screenWidth}
          height={220}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          chartConfig={{
            backgroundGradientFrom: "#0A0F14",
            backgroundGradientTo: "#0A0F14",
            color: () => "#00E5FF",
            labelColor: () => "#A3B5C1",
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14", padding: 20 },
  title: { color: "#FFF", fontSize: 28, fontWeight: "700", marginBottom: 20 },
  sectionTitle: { color: "#A3B5C1", marginTop: 20, marginBottom: 10 },
  chart: {
    borderRadius: 20,
    marginVertical: 10,
  },
});
