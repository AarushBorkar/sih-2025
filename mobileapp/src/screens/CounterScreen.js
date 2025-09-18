import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import CustomButton from "../components/CustomButton";
import { colors } from "../theme";
import { incrementCounter, getCounter } from "../api/api";

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  const fetchCount = async () => {
    try {
      const data = await getCounter();
      setCount(data.count || 0);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to fetch counter.");
    }
  };

  const handleIncrement = async () => {
    try {
      const data = await incrementCounter();
      setCount(data.count);
      if (data.capacityReached) {
        Alert.alert("⚠️ Warning", "Hall capacity reached!");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to increment counter.");
    }
  };

  useEffect(() => {
    fetchCount();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Counter</Text>
      <Text style={styles.count}>{count}</Text>
      <CustomButton title="Increase Counter" onPress={handleIncrement} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    color: colors.maroon,
    fontWeight: "bold",
    marginBottom: 20,
  },
  count: {
    fontSize: 40,
    color: colors.gold,
    marginBottom: 20,
  },
});