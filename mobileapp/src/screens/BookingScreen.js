import React, { useState } from "react";
import { View, Text, TextInput, Alert, StyleSheet } from "react-native";
import CustomButton from "../components/CustomButton";
import { colors } from "../theme";
import { submitBooking } from "../api/api";

export default function BookingScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleBooking = async () => {
    if (!name || !phone) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    try {
      const data = await submitBooking({ name, phone });
      Alert.alert("✅ Booking Confirmed", `ID: ${data.id || "N/A"}`);
      setName("");
      setPhone("");
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Booking failed.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Devotee Booking</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Phone"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <CustomButton title="Submit Booking" onPress={handleBooking} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    color: colors.maroon,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.maroon,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
});