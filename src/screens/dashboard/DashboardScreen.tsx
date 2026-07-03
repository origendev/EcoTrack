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

export default function DashboardScreen() {
  const navigation = useNavigation<any>();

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
              Vishaal 👋
            </Text>
          </View>

          <View style={styles.notification}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#111827"
            />
          </View>
        </View>

        {/* Eco Points Card */}

<View style={styles.pointsCard}>

  <View>

    <Text style={styles.pointsTitle}>
      Eco Points
    </Text>

    <Text style={styles.pointsValue}>
      240
    </Text>

    <Text style={styles.historyText}>
      View History →
    </Text>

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

  <View style={[styles.summaryCard, { backgroundColor: "#EFF6FF" }]}>
    <Ionicons
      name="checkmark-circle"
      size={28}
      color="#2563EB"
    />

    <Text style={styles.summaryNumber}>18</Text>

    <Text style={styles.summaryLabel}>
      Completed
    </Text>
  </View>

  <View style={[styles.summaryCard, { backgroundColor: "#FEFCE8" }]}>
    <Ionicons
      name="time"
      size={28}
      color="#CA8A04"
    />

    <Text style={styles.summaryNumber}>2</Text>

    <Text style={styles.summaryLabel}>
      Pending
    </Text>
  </View>

  <View style={[styles.summaryCard, { backgroundColor: "#ECFDF5" }]}>
    <Ionicons
      name="leaf"
      size={28}
      color={COLORS.primary}
    />

    <Text style={styles.summaryNumber}>240</Text>

    <Text style={styles.summaryLabel}>
      Points
    </Text>
  </View>

</View>

{/* Recent Activity */}

<View style={styles.activitySection}>

  <Text style={styles.activityHeading}>
    Recent Activity
  </Text>

  <View style={styles.activityCard}>

    <View style={styles.activityIcon}>
      <Ionicons
        name="checkmark-circle"
        size={26}
        color="#22C55E"
      />
    </View>

    <View style={{ flex: 1 }}>

      <Text style={styles.activityTitle}>
        Pickup Completed
      </Text>

      <Text style={styles.activitySubtitle}>
        Plastic • Paper • Glass
      </Text>

    </View>

    <Text style={styles.activityTime}>
      Today
    </Text>

  </View>

  <View style={styles.activityCard}>

    <View style={styles.activityIcon}>
      <Ionicons
        name="leaf"
        size={24}
        color={COLORS.primary}
      />
    </View>

    <View style={{ flex: 1 }}>

      <Text style={styles.activityTitle}>
        +50 EcoPoints Earned
      </Text>

      <Text style={styles.activitySubtitle}>
        Recycling Reward
      </Text>

    </View>

    <Text style={styles.activityTime}>
      Yesterday
    </Text>

  </View>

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

const styles = StyleSheet.create({container: {
  flex: 1,
  backgroundColor: "#F8FAFC",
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
  color: COLORS.primary,
},

welcome: {  marginTop: 18,
  color: "#6B7280",
  fontSize: 16,
},

name: {
  fontSize: 28,
  fontWeight: "800",
  color: "#111827",
  marginTop: 5,
},

notification: {
  width: 44,
  height: 44,
  borderRadius: 22,
  backgroundColor: "#fff",
  justifyContent: "center",
  alignItems: "center",

  shadowColor: "#000",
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
  backgroundColor: "#fff",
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
  color: "#111827",
  marginTop: 12,
},

statTitle: {
  marginTop: 6,
  color: "#6B7280",
  fontSize: 14,
},

pickupCard: {
  backgroundColor: "#FFFFFF",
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
  color: "#111827",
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
  color: "#111827",
},

pickupWaste: {
  marginTop: 8,
  fontSize: 15,
  color: "#6B7280",
},

pickupFooter: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 18,
},

locationText: {
  marginLeft: 8,
  color: "#6B7280",
  fontSize: 14,
},

section: {
  marginTop: 24,
  paddingHorizontal: 20,
},

sectionTitle: {
  fontSize: 22,
  fontWeight: "700",
  color: "#111827",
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
  backgroundColor: "#FFFFFF",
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
  color: "#111827",
},

scheduleSubtitle: {
  marginTop: 8,
  color: "#6B7280",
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
  backgroundColor: "#FFFFFF",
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
  color: "#111827",
},

planSubtitle: {
  marginTop: 8,
  color: "#6B7280",
  fontSize: 15,
  lineHeight: 22,
},

planButton: {
  marginTop: 20,
  backgroundColor: "#ECFDF5",
  paddingHorizontal: 18,
  paddingVertical: 10,
  borderRadius: 20,
  alignSelf: "flex-start",
},

planButtonText: {
  color: COLORS.primary,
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
},
summaryNumber: {
  fontSize: 28,
  fontWeight: "700",
  color: "#111827",
  marginTop: 12,
},

summaryLabel: {
  marginTop: 8,
  color: "#6B7280",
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
  color: "#111827",
  marginBottom: 16,
},

activityCard: {
  backgroundColor: "#FFFFFF",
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
  color: "#111827",
},

activitySubtitle: {
  fontSize: 14,
  color: "#6B7280",
  marginTop: 4,
},

activityTime: {
  color: "#9CA3AF",
  fontSize: 13,
  fontWeight: "600",
},
});

