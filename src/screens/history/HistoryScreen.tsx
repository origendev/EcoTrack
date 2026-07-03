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

const history = [
  {
    id: 1,
    waste: "Plastic • Paper • Glass",
    date: "21 July",
    time: "10:00 AM",
    points: 50,
  },
  {
    id: 2,
    waste: "Organic Waste",
    date: "18 July",
    time: "2:00 PM",
    points: 30,
  },
  {
    id: 3,
    waste: "Metal",
    date: "15 July",
    time: "11:30 AM",
    points: 40,
  },
  {
    id: 4,
    waste: "Plastic",
    date: "12 July",
    time: "9:00 AM",
    points: 20,
  },
];

export default function HistoryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Pickup History
        </Text>

        {history.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.iconContainer}>
              <Ionicons
                name="checkmark-circle"
                size={32}
                color="#22C55E"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.title}>
                Pickup Completed
              </Text>

              <Text style={styles.subtitle}>
                {item.waste}
              </Text>

              <Text style={styles.date}>
                {item.date} • {item.time}
              </Text>
            </View>

            <View style={styles.pointsContainer}>
              <Text style={styles.points}>
                +{item.points}
              </Text>

              <Text style={styles.pointsLabel}>
                Points
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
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

  card: {
    backgroundColor: "#fff",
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
    color: "#111827",
  },

  subtitle: {
    marginTop: 4,
    color: "#6B7280",
    fontSize: 15,
  },

  date: {
    marginTop: 6,
    color: "#9CA3AF",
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
    color: "#6B7280",
    fontSize: 12,
  },

});