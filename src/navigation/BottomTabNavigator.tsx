import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import DashboardScreen from "../screens/dashboard/DashboardScreen";

const Tab = createBottomTabNavigator();

import PickupScreen from "../screens/pickup/PickupScreen";


import RewardsScreen from "../screens/rewards/RewardsScreen";

import HistoryScreen from "../screens/history/HistoryScreen";

import ProfileScreen from "../screens/profile/ProfileScreen";

import useTheme from "../hooks/useTheme";
import { COLORS } from "../constants/colors";     


export default function BottomTabNavigator() {

  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
tabBarInactiveTintColor: colors.subText,

       tabBarStyle: {
  height: 70,
  paddingBottom: 10,
  paddingTop: 10,

  backgroundColor: colors.card,

  borderTopColor: colors.border,
  borderTopWidth: 1,

  elevation: 0,
},

tabBarLabelStyle: {
  fontWeight: "600",
  fontSize: 12,
},

tabBarHideOnKeyboard: true,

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
 };
 