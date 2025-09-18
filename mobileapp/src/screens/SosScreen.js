import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import CustomButton from "../components/CustomButton";
import { colors } from "../theme";
import { triggerSOS } from "../api/api";

export default function SosScreen() {
  const handleSOS = async () => {
    try {
      await triggerSOS();
      Alert.alert("🚨 SOS Triggered", "Authorities have been notified.");
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to send SOS.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency SOS</Text>
      <CustomButton title="Send SOS" color="red" onPress={handleSOS} />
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
});