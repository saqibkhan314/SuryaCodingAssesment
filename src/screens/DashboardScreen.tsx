import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import StatCard from "../components/StatCard";

const DashboardScreen = () => {
  const today = "July 18, 2025"; // You can generate dynamically if needed

  return (
    <ScrollView style={styles.container}>
      <StatCard title="Total Orders" value={862} date={today} />
      <StatCard title="Ordered Items This Week" value={156} date={today} />
      <StatCard title="Return Orders" value={12} date={today} />
      <StatCard title="Fulfilled Orders This Week" value={124} date={today} />
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 16,
  },
});
