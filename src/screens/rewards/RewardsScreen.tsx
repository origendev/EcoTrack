import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";

export default function RewardsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.heading}>
          Rewards
        </Text>

        {/* Points Card */}

        <View style={styles.pointsCard}>

          <Text style={styles.pointsLabel}>
            EcoPoints Balance
          </Text>

          <Text style={styles.points}>
            240
          </Text>

          <Text style={styles.pointsSmall}>
            Points
          </Text>

        </View>

        {/* Progress */}

        <View style={styles.progressCard}>

          <View style={styles.progressHeader}>

            <Text style={styles.progressTitle}>
              Next Reward
            </Text>

            <Text style={styles.progressValue}>
              240 / 300
            </Text>

          </View>

          <View style={styles.progressBackground}>
            <View style={styles.progressFill}/>
          </View>

        </View>

        {/* Rewards */}

        <Text style={styles.sectionTitle}>
          Available Rewards
        </Text>

        <RewardCard
          icon="gift"
          title="₹100 Amazon Voucher"
          points="200 Points"
        />

        <RewardCard
          icon="leaf"
          title="Plant a Tree"
          points="150 Points"
        />

        <RewardCard
          icon="cafe"
          title="Coffee Coupon"
          points="300 Points"
        />

      </ScrollView>
    </SafeAreaView>
  );
}

function RewardCard({
  icon,
  title,
  points,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  points: string;
}) {
  return (
    <View style={styles.rewardCard}>

      <View style={styles.rewardIcon}>

        <Ionicons
          name={icon}
          size={28}
          color={COLORS.primary}
        />

      </View>

      <View style={{ flex: 1 }}>

        <Text style={styles.rewardTitle}>
          {title}
        </Text>

        <Text style={styles.rewardPoints}>
          {points}
        </Text>

      </View>

      <TouchableOpacity
  style={styles.redeemButton}
  onPress={() =>
    Alert.alert(
      "Reward Redeemed",
      "Your reward has been redeemed successfully!"
    )
  }
>
      </TouchableOpacity>

    </View>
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

heading: {
  fontSize: 34,
  fontWeight: "700",
  color: "#111827",
  marginTop: 20,
  marginBottom: 24,
},

pointsCard: {
  backgroundColor: COLORS.primary,
  borderRadius: 24,
  padding: 28,
  alignItems: "center",
},

pointsLabel: {
  color: "#D1FAE5",
  fontSize: 18,
},

points: {
  color: "#fff",
  fontSize: 54,
  fontWeight: "700",
  marginTop: 10,
},

pointsSmall: {
  color: "#fff",
  fontSize: 18,
},

progressCard: {
  marginTop: 25,
  backgroundColor: "#fff",
  borderRadius: 18,
  padding: 18,
},

progressHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 15,
},

progressTitle: {
  fontSize: 16,
  fontWeight: "600",
},

progressValue: {
  color: COLORS.primary,
  fontWeight: "700",
},

progressBackground: {
  height: 10,
  backgroundColor: "#E5E7EB",
  borderRadius: 10,
},

progressFill: {
  width: "80%",
  height: 10,
  backgroundColor: COLORS.primary,
  borderRadius: 10,
},

sectionTitle: {
  fontSize: 24,
  fontWeight: "700",
  marginTop: 30,
  marginBottom: 20,
},

rewardCard: {
  backgroundColor: "#fff",
  borderRadius: 18,
  padding: 18,
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 18,
  elevation: 3,
},

rewardIcon: {
  width: 55,
  height: 55,
  borderRadius: 28,
  backgroundColor: "#ECFDF5",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 15,
},

rewardTitle: {
  fontSize: 18,
  fontWeight: "700",
},

rewardPoints: {
  color: "#6B7280",
  marginTop: 4,
},

redeemButton: {
  backgroundColor: COLORS.primary,
  paddingHorizontal: 18,
  paddingVertical: 10,
  borderRadius: 20,
},

redeemText: {
  color: "#fff",
  fontWeight: "700",
},

});