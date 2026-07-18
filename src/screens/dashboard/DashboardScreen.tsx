import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import QuickAction from "../../components/QuickAction";
import { useNavigation } from "@react-navigation/native";
import { useUser } from "@clerk/clerk-expo";
import  { useEffect, useState } from "react";
import api from "../../api/api";
import { useAuth } from "@clerk/clerk-expo";
import { useFocusEffect } from "@react-navigation/native";
import useTheme from "../../hooks/useTheme";

export default function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { colors } = useTheme();
const styles = createStyles(colors);  
   const { user } = useUser();
   const { getToken } = useAuth();
const [stats, setStats] = useState({
  upcomingPickups: 0,
  completedPickups: 0,
  totalPickups: 0,
});
const [recentPickups, setRecentPickups] = useState<any[]>([]);
const [userPoints, setUserPoints] = useState(0);

const loadDashboard = async () => {
  try {
    const [pickupsRes, profileRes] = await Promise.all([
  api.get("/pickups"),
  api.get("/profile"),
]);

const pickups = pickupsRes.data;

setUserPoints(profileRes.data.points);

    setStats({
      totalPickups: pickups.length,

      upcomingPickups: pickups.filter(
        (p: any) =>
          p.status === "PENDING" ||
          p.status === "ASSIGNED"
      ).length,

      completedPickups: pickups.filter(
        (p: any) =>
          p.status === "COMPLETED"
      ).length,
    });

    setRecentPickups(pickups.slice(0, 3));


  } catch (err: any) {
    console.log(err.response?.data || err);
  } finally {
    setLoading(false);
  }
};
useFocusEffect(
  React.useCallback(() => {
    loadDashboard();

    return () => {};
  }, [])
);

const [loading, setLoading] = useState(true);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}

    <View style={styles.header}>
  <View>
    <Text style={styles.logo}>🌿 EcoTrack</Text>

    <Text style={styles.welcome}>
      Welcome back,
    </Text>

    <Text style={styles.name}>
      {user?.firstName ?? "User"} 👋
    </Text>
  </View>

  <TouchableOpacity
    style={styles.notification}
    onPress={() =>
      Alert.alert(
        "Notifications",
        "No new notifications."
      )
    }
  >
    <Ionicons
      name="notifications-outline"
      size={22}
      color={colors.text}
    />
  </TouchableOpacity>
</View>



<TouchableOpacity
  style={[
    styles.recyclerCard,
    { backgroundColor: colors.card }
  ]}
  onPress={() => navigation.navigate("RecyclerDashboard")}
>
  <View style={styles.recyclerIcon}>
    <Ionicons
      name="cube-outline"
      size={28}
      color="#10B981"
    />
  </View>

  <View style={{ flex: 1 }}>
    <Text style={styles.recyclerTitle}>
      Recycler Portal
    </Text>

    <Text style={styles.recyclerSubtitle}>
      Manage pending pickups and complete collections
    </Text>
  </View>

  <Ionicons
    name="chevron-forward"
    size={22}
    color={colors.text}
  />
</TouchableOpacity>

        {/* Eco Points Card */}

<View style={styles.pointsCard}>

  <View>

    <Text style={styles.pointsTitle}>
      Eco Points
    </Text>

    <Text style={styles.pointsValue}>
  {userPoints}
</Text> 

    <TouchableOpacity
  onPress={() => navigation.navigate("History")}
>
  <Text style={styles.historyText}>
    View History →
  </Text>
</TouchableOpacity>

  </View>

  <View style={styles.pointsIcon}>

    <Ionicons
      name="leaf"
      size={34}
      color="#FFFFFF"
    />

  </View>

</View>

{/* Schedule Pickup Card */}

<View style={styles.scheduleCard}>

  <View style={{ flex: 1 }}>

    <Text style={styles.scheduleTitle}>
      Schedule Pickup
    </Text>

    <Text style={styles.scheduleSubtitle}>
      Book a waste pickup at your convenience.
    </Text>

    <TouchableOpacity
  style={styles.scheduleButton}
  onPress={() => navigation.navigate("Pickup")}
>
      <Text style={styles.scheduleButtonText}>
        Schedule Now
      </Text>
    </TouchableOpacity>

  </View>

  <View style={styles.truckCircle}>
    <Text style={{ fontSize: 42 }}>🚛</Text>
  </View>

</View>

         {/* Statistics */}

{/*
<View style={styles.statsContainer}>

  <View style={styles.statCard}>
    <Ionicons
      name="calendar-outline"
      size={28}
      color={COLORS.primary}
    />
    <Text style={styles.statNumber}>12</Text>
    <Text style={styles.statTitle}>Today's Pickups</Text>
  </View>

  <View style={styles.statCard}>
    <Ionicons
      name="leaf-outline"
      size={28}
      color={COLORS.primary}
    />
    <Text style={styles.statNumber}>240</Text>
    <Text style={styles.statTitle}>EcoPoints</Text>
  </View>

  <View style={styles.statCard}>
    <Ionicons
      name="checkmark-circle-outline"
      size={28}
      color={COLORS.primary}
    />
    <Text style={styles.statNumber}>38</Text>
    <Text style={styles.statTitle}>Completed</Text>
  </View>

  <View style={styles.statCard}>
    <Ionicons
      name="leaf-outline"
      size={28}
      color={COLORS.primary}
    />
    <Text style={styles.statNumber}>142kg</Text>
    <Text style={styles.statTitle}>Recycled</Text>
  </View>

</View>
*/}

{/* View Plans */}

<View style={styles.planCard}>

  <View style={{ flex: 1 }}>

    <Text style={styles.planTitle}>
      View Plans
    </Text>

    <Text style={styles.planSubtitle}>
      Compare pricing and premium recycling plans.
    </Text>

   <TouchableOpacity
  style={styles.planButton}
  onPress={() => navigation.navigate("Plans")}
>
  <Text style={styles.planButtonText}>
    Explore Plans
  </Text>
</TouchableOpacity>

  </View>

  <View style={styles.planIcon}>
    <Ionicons
      name="cube-outline"
      size={42}
      color={COLORS.primary}
    />
  </View>

</View>

{/* Summary Cards */}

<View style={styles.summaryContainer}>

  <View style={styles.summaryCard}>
    <Ionicons
      name="checkmark-circle"
      size={28}
      color="#2563EB"
    />

    <Text style={styles.summaryNumber}>
  {stats.completedPickups}
</Text>

    <Text style={styles.summaryLabel}>
      Completed
    </Text>
  </View>

  <View style={styles.summaryCard}>
    <Ionicons
      name="time"
      size={28}
      color="#CA8A04"
    />

    <Text style={styles.summaryNumber}>
  {stats.upcomingPickups}
</Text>

    <Text style={styles.summaryLabel}>
      Pending
    </Text>
  </View>

  <View style={styles.summaryCard}>
    <Ionicons
      name="leaf"
      size={28}
      color={COLORS.primary}
    />

    <Text style={styles.summaryNumber}>
  {stats.totalPickups}
</Text>

<Text style={styles.summaryLabel}>
  Total
</Text>
  </View>

</View>

{/* Recent Activity */}

<View style={styles.activitySection}>
<Text style={styles.activityHeading}>
  Recent Activity
</Text>
{recentPickups.map((pickup) => (
  <View key={pickup.id} style={styles.activityCard}>

    <View style={styles.activityIcon}>
      <Ionicons
        name={
          pickup.status === "COMPLETED"
            ? "checkmark-circle"
            : pickup.status === "PENDING"
            ? "time"
            : pickup.status === "ASSIGNED"
            ? "bicycle"
            : "close-circle"
        }
        size={26}
        color={
          pickup.status === "COMPLETED"
            ? "#22C55E"
            : pickup.status === "PENDING"
            ? "#CA8A04"
            : pickup.status === "ASSIGNED"
            ? "#2563EB"
            : "#DC2626"
        }
      />
    </View>

    <View style={{ flex: 1 }}>
      <Text style={styles.activityTitle}>
        {pickup.status.charAt(0) + pickup.status.slice(1).toLowerCase()} Pickup
      </Text>

      <Text style={styles.activitySubtitle}>
        📍 {pickup.address}
      </Text>
    </View>

    <Text style={styles.activityTime}>
      {new Date(pickup.scheduledDate).toLocaleDateString()}
    </Text>

  </View>
))}

</View>
        {/* Quick Actions */}

 {/*
<View style={styles.section}>

  <Text style={styles.sectionTitle}>
    Quick Actions
  </Text>

  <View style={styles.quickRow}>

    <QuickAction
      title="Schedule"
      icon={
        <Ionicons
          name="calendar-outline"
          size={28}
          color={COLORS.primary}
        />
      }
    />

    <QuickAction
      title="Rewards"
      icon={
        <Ionicons
          name="gift-outline"
          size={28}
          color={COLORS.primary}
        />
      }
    />

    <QuickAction
      title="History"
      icon={
        <Ionicons
          name="time-outline"
          size={28}
          color={COLORS.primary}
        />
      }
    />

    <QuickAction
      title="Profile"
      icon={
        <Ionicons
          name="person-outline"
          size={28}
          color={COLORS.primary}
        />
      }
    />

  </View>

</View>
*/}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: colors.background,
},

header: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 20,
  paddingTop: 20,
},

logo: {
  fontSize: 24,
  fontWeight: "700",
  color: colors.primary,
},

welcome: {  marginTop: 18,
  color: colors.subText,
  fontSize: 16,
},

name: {
  fontSize: 28,
  fontWeight: "800",
  color: colors.text,
  marginTop: 5,
},

notification: {
  width: 44,
  height: 44,
  borderRadius: 22,
backgroundColor: colors.card,
  justifyContent: "center",
  alignItems: "center",

 shadowColor: colors.shadow,  
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 5,
},

statsContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 20,
  marginTop: 30,
},

statCard: {
  width: "48%",
  backgroundColor: colors.card,
  borderRadius: 18,
  padding: 18,
  marginBottom: 16,

  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 4,
},

statNumber: {
  fontSize: 28,
  fontWeight: "700",
  color: colors.text,
  marginTop: 12,
},

statTitle: {
  marginTop: 6,
  color: colors.subText,
  fontSize: 14,
},

pickupCard: {
  backgroundColor: colors.card,
  marginHorizontal: 20,
  marginTop: 10,
  borderRadius: 20,
  padding: 20,

  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 4,
},

pickupHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

pickupTitle: {
  fontSize: 20,
  fontWeight: "700",
  color: colors.text
},

statusBadge: {
  backgroundColor: "#DCFCE7",
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 20,
},

statusText: {
  color: "#16A34A",
  fontWeight: "700",
  fontSize: 12,
},

pickupDate: {
  marginTop: 18,
  fontSize: 18,
  fontWeight: "700",
  color: colors.text,
},

pickupWaste: {
  marginTop: 8,
  fontSize: 15,
  color: colors.text,
},

pickupFooter: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 18,
},

locationText: {
  marginLeft: 8,
  color: colors.subText,
  fontSize: 14,
},

section: {
  marginTop: 24,
  paddingHorizontal: 20,
},

sectionTitle: {
  fontSize: 22,
  fontWeight: "700",
  color: colors.text,
  marginBottom: 18,
},

quickRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

pointsCard: {
  backgroundColor: COLORS.primary,
  marginHorizontal: 20,
  marginTop: 25,
  borderRadius: 24,
  padding: 24,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

pointsTitle: {
  color: "#D1FAE5",
  fontSize: 16,
},

pointsValue: {
  color: "#FFFFFF",
  fontSize: 46,
  fontWeight: "800",
  marginTop: 10,
},

historyText: {
  color: "#FFFFFF",
  fontSize: 15,
  fontWeight: "600",
  marginTop: 18,
},

pointsIcon: {
  width: 72,
  height: 72,
  borderRadius: 36,
  backgroundColor: "rgba(255,255,255,0.15)",
  justifyContent: "center",
  alignItems: "center",
},

scheduleCard: {
  backgroundColor: colors.card,
  marginHorizontal: 20,
  marginTop: 20,
  borderRadius: 24,
  padding: 22,
  flexDirection: "row",
  alignItems: "center",

  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 4,
},

scheduleTitle: {
  fontSize: 24,
  fontWeight: "700",
  color: colors.text,
},

scheduleSubtitle: {
  marginTop: 8,
  color: colors.subText,
  fontSize: 15,
  lineHeight: 22,
},

scheduleButton: {
  marginTop: 22,
  backgroundColor: COLORS.primary,
  alignSelf: "flex-start",
  paddingHorizontal: 22,
  paddingVertical: 12,
  borderRadius: 24,
},

scheduleButtonText: {
  color: "#fff",
  fontWeight: "700",
  fontSize: 15,
},

truckCircle: {
  width: 110,
  height: 110,
  borderRadius: 55,
  backgroundColor: "#ECFDF5",
  justifyContent: "center",
  alignItems: "center",
},


planCard: {
backgroundColor: colors.card,
  marginHorizontal: 20,
  marginTop: 20,
  borderRadius: 24,
  padding: 22,
  flexDirection: "row",
  alignItems: "center",

  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 4,
},

planTitle: {
  fontSize: 22,
  fontWeight: "700",
color: colors.text,},

planSubtitle: {
  marginTop: 8,
  color: colors.subText,
  fontSize: 15,
  lineHeight: 22,
},

planButton: {
  marginTop: 20,
  backgroundColor: colors.primary,
  paddingHorizontal: 18,
  paddingVertical: 10,
  borderRadius: 20,
  alignSelf: "flex-start",
},

planButtonText: {
  color: colors.text,
  fontWeight: "700",
},

planIcon: {
  width: 90,
  height: 90,
  borderRadius: 45,
  backgroundColor: "#F0FDF4",
  justifyContent: "center",
  alignItems: "center",
},

summaryContainer: {
  flexDirection: "row",
  justifyContent: "space-between",
  paddingHorizontal: 20,
  marginTop: 22,
  marginBottom: 24,
},

summaryCard: {
  width: "31%",
  height: 150,
  borderRadius: 18,
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 8,
  backgroundColor: colors.card,
},
summaryNumber: {
  fontSize: 28,
  fontWeight: "700",
  color: colors.text,
  marginTop: 12,  
},

summaryLabel: {
  marginTop: 8,
  color: colors.subText,
  fontSize: 14,
  textAlign: "center",
},

activitySection: {
  marginTop: 28,
  paddingHorizontal: 20,
},

activityHeading: {
  fontSize: 24,
  fontWeight: "700",
  color: colors.text,
  marginBottom: 16,
},

activityCard: {
  backgroundColor: colors.card,
  borderRadius: 18,
  padding: 18,
  marginBottom: 14,
  flexDirection: "row",
  alignItems: "center",

  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 3,
},

activityIcon: {
  width: 52,
  height: 52,
  borderRadius: 26,
  backgroundColor: "#F0FDF4",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 14,
},

activityTitle: {
  fontSize: 16,
  fontWeight: "700",
  color: colors.text,
},

activitySubtitle: {
  fontSize: 14,
  color: colors.subText,
  marginTop: 4,
},

activityTime: {
  color: colors.subText,
  fontSize: 13,
  fontWeight: "600",
},


recyclerCard: {
  marginHorizontal: 20,
  marginTop: 16,
  marginBottom: 10,
  padding: 18,
  borderRadius: 18,
  flexDirection: "row",
  alignItems: "center",
  elevation: 3,
},

recyclerIcon: {
  width: 55,
  height: 55,
  borderRadius: 28,
  backgroundColor: "#ECFDF5",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 15,
},

recyclerTitle: {
  fontSize: 17,
  fontWeight: "700",
  color: colors.text,
},

recyclerSubtitle: {
  marginTop: 4,
  fontSize: 13,
  color: colors.subText,
},
});

