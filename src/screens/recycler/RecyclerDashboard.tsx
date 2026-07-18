import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useNavigation,
  useFocusEffect,
} from "@react-navigation/native";
import useTheme from "../../hooks/useTheme";
import { COLORS } from "../../constants/colors";
import api from "../../api/api";

export default function RecyclerDashboard() {
  const navigation = useNavigation<any>();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [stats, setStats] = useState({
    pending: 0,
    accepted: 0,
    completed: 0,
    today: 0,
  });

  const loadStats = async () => {
    try {
      const res = await api.get("/pickups");
      const pickups = res.data;

      const today = new Date().toDateString();

      setStats({
        pending: pickups.filter(
          (p: any) => p.status === "PENDING"
        ).length,

        accepted: pickups.filter(
          (p: any) => p.status === "ASSIGNED"
        ).length,

        completed: pickups.filter(
          (p: any) => p.status === "COMPLETED"
        ).length,

        today: pickups.filter(
          (p: any) =>
            new Date(p.scheduledDate).toDateString() === today
        ).length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadStats();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.header}>
          <Text style={styles.title}>♻️ Recycler Portal</Text>

          <Text style={styles.subtitle}>
            Manage waste pickup requests.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons
              name="time"
              size={30}
              color="#F59E0B"
            />
            <Text style={styles.statNumber}>
              {stats.pending}
            </Text>
            <Text style={styles.statLabel}>
              Pending
            </Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons
              name="checkmark-circle"
              size={30}
              color="#2563EB"
            />
            <Text style={styles.statNumber}>
              {stats.accepted}
            </Text>
            <Text style={styles.statLabel}>
              Accepted
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons
              name="leaf"
              size={30}
              color="#16A34A"
            />
            <Text style={styles.statNumber}>
              {stats.completed}
            </Text>
            <Text style={styles.statLabel}>
              Completed
            </Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons
              name="calendar"
              size={30}
              color="#7C3AED"
            />
            <Text style={styles.statNumber}>
              {stats.today}
            </Text>
            <Text style={styles.statLabel}>
              Today
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("PendingPickups")
          }
        >
          <Ionicons
            name="list"
            size={22}
            color="#fff"
          />

          <Text style={styles.buttonText}>
            View Pending Pickups
          </Text>
        </TouchableOpacity>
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
      padding: 20,
    },

    title: {
      fontSize: 30,
      fontWeight: "800",
      color: colors.text,
    },

    subtitle: {
      marginTop: 6,
      fontSize: 15,
      color: colors.subText,
    },

    statsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      marginTop: 20,
    },

    statCard: {
      width: "48%",
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 20,
      alignItems: "center",
    },

    statNumber: {
      marginTop: 12,
      fontSize: 30,
      fontWeight: "800",
      color: colors.text,
    },

    statLabel: {
      marginTop: 6,
      fontSize: 15,
      color: colors.subText,
    },

    button: {
      marginHorizontal: 20,
      marginTop: 30,
      backgroundColor: COLORS.primary,
      borderRadius: 20,
      padding: 18,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },

    buttonText: {
      marginLeft: 10,
      color: "#fff",
      fontWeight: "700",
      fontSize: 17,
    },
  });