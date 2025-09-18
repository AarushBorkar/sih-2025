import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CounterScreen from "./src/screens/CounterScreen";
import SosScreen from "./src/screens/SosScreen";
import BookingScreen from "./src/screens/BookingScreen";
import { colors } from "./src/theme";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: colors.maroon },
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: colors.white,
          headerStyle: { backgroundColor: colors.saffron },
          headerTintColor: colors.white,
        }}
      >
        <Tab.Screen name="Counter" component={CounterScreen} />
        <Tab.Screen name="SOS" component={SosScreen} />
        <Tab.Screen name="Booking" component={BookingScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}