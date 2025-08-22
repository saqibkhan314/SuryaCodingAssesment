import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import StatCard from "../components/StatCard";

const Cards1Screen = () => {
  const today = "July 18, 2025"; // can be dynamic later

  return (
    <ScrollView style={styles.container}>
      <StatCard title="Total Orders" value={862} date={today} />
      <StatCard title="Ordered Items This Week" value={156} date={today} />
      <StatCard title="Return Orders" value={12} date={today} />
      <StatCard title="Fulfilled Orders This Week" value={124} date={today} />
    </ScrollView>
  );
};

export default Cards1Screen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    padding: 16,
  },
});
