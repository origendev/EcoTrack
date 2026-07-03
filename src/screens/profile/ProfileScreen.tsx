import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";

export default function ProfileScreen() {
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          onPress: () =>
            Alert.alert("Logged Out", "Demo logout successful."),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={60}
              color="#fff"
            />
          </View>

          <Text style={styles.name}>
            Vishaal
          </Text>

          <Text style={styles.email}>
            vishaal@email.com
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Pickups</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>240</Text>
            <Text style={styles.statLabel}>EcoPoints</Text>
          </View>
        </View>

     <MenuItem
  icon="person-circle"
  title="Edit Profile"
  onPress={() =>
    Alert.alert(
      "Edit Profile",
      "Profile editing will be available in the next update."
    )
  }
/>

<MenuItem
  icon="notifications"
  title="Notifications"
  onPress={() =>
    Alert.alert(
      "Notifications",
      "No new notifications."
    )
  }
/>

<MenuItem
  icon="shield-checkmark"
  title="Privacy Policy"
  onPress={() =>
    Alert.alert(
      "Privacy Policy",
      "Your data is securely protected by EcoTrack."
    )
  }
/>

<MenuItem
  icon="help-circle"
  title="Help & Support"
  onPress={() =>
    Alert.alert(
      "Help & Support",
      "Email: support@ecotrack.com\nPhone: +91 98765 43210"
    )
  }
/>

<MenuItem
  icon="settings"
  title="Settings"
  onPress={() =>
    Alert.alert(
      "Settings",
      "Settings module coming soon."
    )
  }
/>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={22}
            color="#fff"
          />

          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
function MenuItem({
  icon,
  title,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={icon}
        size={24}
        color={COLORS.primary}
      />

      <Text style={styles.menuText}>
        {title}
      </Text>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#9CA3AF"
      />
    </TouchableOpacity>
  );
}
  
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    padding: 20,
  },

  profileCard: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 15,
  },

  email: {
    color: "#6B7280",
    marginTop: 5,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  statCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    elevation: 3,
  },

  statNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.primary,
  },

  statLabel: {
    color: "#6B7280",
    marginTop: 5,
  },

  menuItem: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 17,
    fontWeight: "600",
  },

  logoutButton: {
    marginTop: 20,
    backgroundColor: "#EF4444",
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    marginLeft: 10,
  },
});