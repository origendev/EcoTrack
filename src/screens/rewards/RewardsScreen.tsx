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
import { useFocusEffect } from "@react-navigation/native";
import api from "../../api/api";
import useTheme from "../../hooks/useTheme";

export default function RewardsScreen() {
const [userPoints, setUserPoints] = React.useState(0);
const { colors } = useTheme();
function RewardCard({
  icon,
  title,
  points,
  requiredPoints,
  userPoints,
  setUserPoints,
  
  
}:  {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  points: string;
  requiredPoints: number;
  userPoints: number;
  setUserPoints: React.Dispatch<React.SetStateAction<number>>;
}) {
  const canRedeem = userPoints >= requiredPoints;
  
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
  style={[
    styles.redeemButton,
    {
      backgroundColor: canRedeem ? COLORS.primary : "#D1D5DB",
    },
  ]}
  disabled={!canRedeem}
 onPress={() =>
  Alert.alert(
    "Redeem Reward",
    `Redeem this reward for ${requiredPoints} EcoPoints?`,
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Redeem",
        onPress: () => {
          setUserPoints((prev) => prev - requiredPoints);

          Alert.alert(
            "Success",
            "Reward redeemed successfully!"
          );
        },
      },
    ]
  )
}
>
  <Text style={styles.redeemText}>
    {canRedeem ? "Redeem" : "Locked"}
  </Text>
</TouchableOpacity>
    </View>
  );
}

const styles = createStyles(colors);
useFocusEffect(
  React.useCallback(() => {
    const loadPoints = async () => {
      try {
        const res = await api.get("/profile");

        setUserPoints(res.data.points);
      } catch (err) {
        console.log("Profile Error:", err);
      }
    };

    loadPoints();

    return () => {};
  }, [])
);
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
          {userPoints}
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
              {userPoints} / 300
             </Text>

          </View>

          <View style={styles.progressBackground}>
            <View
  style={[
    styles.progressFill,
    {
      width: `${Math.min((userPoints / 300) * 100, 100)}%`,
    },
  ]}
/>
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
      requiredPoints={200}
  userPoints={userPoints}
  setUserPoints={setUserPoints}
  />

  <RewardCard
    icon="leaf"
    title="Plant a Tree"
    points="150 Points"
      requiredPoints={200}
  userPoints={userPoints}
  setUserPoints={setUserPoints}
  />

  <RewardCard
    icon="cafe"
    title="Coffee Coupon"
    points="300 Points"
      requiredPoints={200}
  userPoints={userPoints}
  setUserPoints={setUserPoints}
  />    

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

content: {
  padding: 20,
},

heading: {
  fontSize: 34,
  fontWeight: "700",
 color: colors.text,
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
 backgroundColor: colors.card,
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
  color: colors.text, 
},

progressValue: {
  color: COLORS.primary,
  fontWeight: "700",
},

progressBackground: {
  height: 10,
  backgroundColor: colors.border,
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
  color: colors.text,
},

rewardCard: {
 backgroundColor: colors.card,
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
  color: colors.text,
},

rewardPoints: {
  
  marginTop: 4,
  color: colors.subText,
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