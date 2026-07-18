import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "@clerk/clerk-expo";
import SignUpScreen from "../screens/auth/SignUpScreen";
import BottomTabNavigator from "./BottomTabNavigator";
import PlansScreen from "../screens/plans/PlansScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import PickupDetailsScreen from "../screens/history/PickupDetailsScreen";
import SettingsScreen from "../screens/profile/SettingsScreen";
import AboutScreen from "../screens/settings/AboutScreen";
import PrivacyPolicyScreen from "../screens/settings/PrivacyPolicyScreen";
import TermsScreen from "../screens/settings/TermsScreen";
import EditProfileScreen from "../screens/settings/EditProfileScreen";
import NotificationsScreen from "../screens/settings/NotificationsScreen";
import RecyclerDashboard from "../screens/recycler/RecyclerDashboard";
import PendingPickups from "../screens/recycler/PendingPickups";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { isLoaded, isSignedIn } = useAuth();

  // Wait until Clerk restores any saved session
  if (!isLoaded) {
    return null;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {isSignedIn ? (
        <>
          <Stack.Screen
            name="Main"
            component={BottomTabNavigator}
          />

          <Stack.Screen
            name="Plans"
            component={PlansScreen}
          />
          <Stack.Screen
  name="PickupDetails"
  component={PickupDetailsScreen}
/>
<Stack.Screen
  name="Settings"
  component={SettingsScreen}
/>

<Stack.Screen
  name="About"
  component={AboutScreen}
/>

<Stack.Screen
  name="PrivacyPolicy"
  component={PrivacyPolicyScreen}
/>
<Stack.Screen
  name="Terms"
  component={TermsScreen}
/>

<Stack.Screen
  name="EditProfile"
  component={EditProfileScreen}
/>
<Stack.Screen
  name="Notifications"
  component={NotificationsScreen}
  options={{
    title: "Notifications",
  }}
/>


<Stack.Screen
  name="RecyclerDashboard"
  component={RecyclerDashboard}
/>

<Stack.Screen
    name="PendingPickups"
    component={PendingPickups}
/>



        </>
      ) : (
       <>
  <Stack.Screen
    name="Login"
    component={LoginScreen}
  />

  <Stack.Screen
    name="SignUp"
    component={SignUpScreen}
  />
</>

      )}
    </Stack.Navigator>
  );
}