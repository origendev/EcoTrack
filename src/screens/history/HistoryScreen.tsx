import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import api from "../../api/api";
import { useFocusEffect } from "@react-navigation/native";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import useTheme from "../../hooks/useTheme";

const getStatusConfig = (status: string) => {
  switch (status) {
    case "PENDING":
      return {
        icon: "time",
        iconColor: "#D97706",
        iconBackground: "#FEF3C7",
        label: "Pending",
      };

    case "ASSIGNED":
      return {
        icon: "bicycle",
        iconColor: "#2563EB",
        iconBackground: "#DBEAFE",
        label: "Assigned",
      };

    case "COMPLETED":
      return {
        icon: "checkmark-circle",
        iconColor: "#16A34A",
        iconBackground: "#DCFCE7",
        label: "Completed",
      };

    case "CANCELLED":
      return {
        icon: "close-circle",
        iconColor: "#DC2626",
        iconBackground: "#FEE2E2",
        label: "Cancelled",
      };

    default:
      return {
        icon: "help-circle",
        iconColor: "#6B7280",
        iconBackground: "#E5E7EB",
        label: "Unknown",
      };
  }
};



export default function HistoryScreen() {
  const navigation = useNavigation<any>();
  const { colors } = useTheme();
const styles = createStyles(colors);
  const [history, setHistory] = React.useState<any[]>([]);
useFocusEffect(
  React.useCallback(() => {
    const loadHistory = async () => {
      try {
        const res = await api.get("/pickups");

        console.log("History:", res.data);

        setHistory(res.data);
      } catch (err: any) {
        console.log(
          "History Error:",
          err.response?.data || err.message
        );
      }
    };

    loadHistory();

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
          Pickup History
        </Text>

{history.map((item) => {

  const statusConfig = getStatusConfig(item.status);

  return (

    <TouchableOpacity
  key={item.id}
  style={styles.card}
  activeOpacity={0.8}
  onPress={() =>
    navigation.navigate("PickupDetails", {
      pickupId: item.id,
    })
  }
>

      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: statusConfig.iconBackground,
          },
        ]}
      >
        <Ionicons
          name={statusConfig.icon as any}
          size={32}
          color={statusConfig.iconColor}
        />
      </View>

      <View style={{ flex: 1 }}>

        <Text style={styles.title}>
          Pickup {statusConfig.label}
        </Text>

       <Text style={styles.subtitle}>
  📍 {item.address}
</Text>

{item.items?.map((waste: any) => (
  <Text
    key={waste.id}
    style={{
       color: colors.subText,
      marginTop: 4,
      fontSize: 14,
    }}
  >
    ♻ {waste.category.name} ({waste.quantity} {waste.unit})
  </Text>
))}

<Text style={styles.date}>
  {new Date(item.scheduledDate).toLocaleDateString()} • {item.timeSlot}
</Text>

      </View>

      <View style={styles.pointsContainer}>

        <Text style={styles.points}>
          {item.points > 0 ? `+${item.points}` : "-"}
        </Text>

        <Text style={styles.pointsLabel}>
          {item.points > 0 ? "Points" : ""}
        </Text>

      </View>

    </TouchableOpacity>

  );

})}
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

  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },

  subtitle: {
    marginTop: 4,
    color: colors.subText,
    fontSize: 15,
  },

  date: {
    marginTop: 6,
   color: colors.subText,
    fontSize: 13,
  },

  pointsContainer: {
    alignItems: "center",
  },

  points: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.primary,
  },

  pointsLabel: {
    color: colors.subText,
    fontSize: 12,
  },

});