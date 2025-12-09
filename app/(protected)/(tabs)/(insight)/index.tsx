import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { LineChart, PieChart, BarChart } from "react-native-chart-kit";
import Animated, { FadeInUp } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const screenWidth = Dimensions.get("window").width - 40;

export default function InsightsScreen() {
  return (
    <SafeAreaView style={{flex:1,backgroundColor:"#0A0F14"}} edges={['top','left']}>

    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* LINE CHART */}
      <Animated.View entering={FadeInUp.delay(150)} style={styles.card}>
        <Text style={styles.chartTitle}>Monthly Spend Trend</Text>
        <LineChart
          data={{
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              { data: [12000, 13500, 12800, 15200, 16000, 15500] },
            ],
          }}
          width={screenWidth}
          height={220}
          yAxisLabel="₹"
          chartConfig={{
            backgroundGradientFrom: "#0F1E25",
            backgroundGradientTo: "#0F1E25",
            color: () => "#00E5FF",
            labelColor: () => "#A3B5C1",
            propsForDots: {
              r: "5",
              strokeWidth: "2",
              stroke: "#00E5FF",
            },
          }}
          bezier
          style={styles.chart}
        />
      </Animated.View>

      {/* PIE CHART */}
      <Animated.View entering={FadeInUp.delay(300)} style={styles.card}>
        <Text style={styles.chartTitle}>Category Distribution</Text>

        <PieChart
          data={[
            { name: "Food", population: 40, color: "#00E5FF", legendFontColor: "#FFF", legendFontSize: 13 },
            { name: "Travel", population: 15, color: "#00B8D9", legendFontColor: "#FFF", legendFontSize: 13 },
            { name: "Shopping", population: 22, color: "#48C0C2", legendFontColor: "#FFF", legendFontSize: 13 },
            { name: "Fuel", population: 12, color: "#7CF0FF", legendFontColor: "#FFF", legendFontSize: 13 },
            { name: "Bills", population: 11, color: "#A8FFFF", legendFontColor: "#FFF", legendFontSize: 13 },
          ]}
          width={screenWidth}
          height={240}
          accessor="population"
          backgroundColor="transparent"
          chartConfig={{
            color: () => "#00E5FF",
            labelColor: () => "#A3B5C1",
          }}
          paddingLeft="15"
        />
      </Animated.View>

      {/* BAR CHART */}
      <Animated.View entering={FadeInUp.delay(450)} style={styles.card}>
        <Text style={styles.chartTitle}>Day-wise Spending</Text>

        <BarChart
          data={{
            labels: ["M", "T", "W", "T", "F", "S", "S"],
            datasets: [
              { data: [1200, 980, 1600, 1450, 2100, 1750, 1400] },
            ],
          }}
          width={screenWidth}
          height={260}
          yAxisLabel="₹"
          chartConfig={{
            backgroundGradientFrom: "#0F1E25",
            backgroundGradientTo: "#0F1E25",
            color: () => "#00E5FF",
            labelColor: () => "#A3B5C1",
            barPercentage: 0.5,
          }}
          style={styles.chart}
        />
      </Animated.View>

      {/* AI INSIGHTS */}
      <Text style={styles.sectionTitle}>AI Insights</Text>

 <View style={{marginBottom:30}}>
       {[
        "Your average grocery spend increased by 18% 🍕",
        "You spend most using UPI ID *@oksbi",
        "Your travel category reduced by 24% compared to last month",
      ].map((msg, i) => (
        <Animated.View
          key={i}
          entering={FadeInUp.delay(600 + i * 150)}
          style={styles.aiCard}
        >
          <Text style={styles.spark}>✨</Text>
          <Text style={styles.aiText}>{msg}</Text>
        </Animated.View>
      ))}
 </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F14",
    padding: 16,
  },
  card: {
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
  },
  chartTitle: {
    color: "#00E5FF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  chart: {
    borderRadius: 20,
    marginTop: 10,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    marginTop: 10,
  },
  aiCard: {
    flexDirection: "row",
    backgroundColor: "#0F1E25",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.10)",
    marginBottom: 10,
  },
  aiText: {
    color: "#A3B5C1",
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
  spark: {
    fontSize: 22,
    marginRight: 10,
  },
});