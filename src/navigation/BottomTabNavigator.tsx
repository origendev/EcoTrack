import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import DashboardScreen from "../screens/dashboard/DashboardScreen";

const Tab = createBottomTabNavigator();

import PickupScreen from "../screens/pickup/PickupScreen";


import RewardsScreen from "../screens/rewards/RewardsScreen";

import HistoryScreen from "../screens/history/HistoryScreen";

import ProfileScreen from "../screens/profile/ProfileScreen";


export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#10B981",
        tabBarInactiveTintColor: "#9CA3AF",

        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopWidth: 0,
          elevation: 10,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          switch (route.name) {
            case "Home":
              iconName = "home";
              break;

            case "Pickup":
              iconName = "calendar";
              break;

           

            case "Rewards":
              iconName = "gift";
              break;

            case "Profile":
              iconName = "person";
              break;
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
      />

      <Tab.Screen
        name="Pickup"
        component={PickupScreen}
      />

      <Tab.Screen
  name="History"
  component={HistoryScreen}
/>

    

      <Tab.Screen
        name="Rewards"
        component={RewardsScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}