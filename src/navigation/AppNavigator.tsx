import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BottomTabNavigator from "./BottomTabNavigator";
import PlansScreen from "../screens/plans/PlansScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Main"
        component={BottomTabNavigator}
      />

      <Stack.Screen
        name="Plans"
        component={PlansScreen}
      />
    </Stack.Navigator>
  );
}