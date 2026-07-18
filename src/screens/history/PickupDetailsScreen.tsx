import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import api from "../../api/api";    

import { Ionicons } from "@expo/vector-icons";
import useTheme from "../../hooks/useTheme";


export default function PickupDetailsScreen() {
    const route = useRoute<any>();
const navigation = useNavigation<any>();
const { colors } = useTheme();
const styles = createStyles(colors);
const { pickupId } = route.params;

console.log("Route Params:", route.params);

const [pickup, setPickup] = useState<any>(null);
useEffect(() => {
  const loadPickup = async () => {
    console.log("Pickup ID:", pickupId);
    try {
      const res = await api.get(`/pickups/${pickupId}`);

      console.log("Pickup Details:", res.data);

      setPickup(res.data);
      console.log("User Object:", res.data.user);
    } catch (err: any) {
      console.log(
        "Pickup Details Error:",
        err.response?.data || err.message
      );
    }
  };

  loadPickup();
}, [pickupId]);
if (!pickup) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Loading Pickup...</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

return (
  <SafeAreaView style={styles.container}>
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Pickup Details
      </Text>

      {/* Address Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📍 Address
        </Text>

        <Text style={styles.cardValue}>
          {pickup.address}
        </Text>
      </View>

      {/* Schedule Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          📅 Schedule
        </Text>

        <Text style={styles.infoText}>
          Date: {new Date(pickup.scheduledDate).toLocaleDateString()}
        </Text>

        <Text style={styles.infoText}>
          Time: {pickup.timeSlot}
        </Text>

        <View style={styles.statusRow}>
          <Text style={styles.infoText}>
            Status:
          </Text>

          <View
            style={[
              styles.statusBadge,
              pickup.status === "COMPLETED"
                ? styles.completed
                : pickup.status === "PENDING"
                ? styles.pending
                : pickup.status === "ASSIGNED"
                ? styles.assigned
                : styles.cancelled,
            ]}
          >
            <Text style={styles.statusText}>
              {pickup.status}
            </Text>
          </View>
        </View>
      </View>

{/* Waste Items Card */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>
    ♻ Waste Items
  </Text>

  {pickup.items.map((item: any) => (
    <View key={item.id} style={styles.itemRow}>
      <Text style={styles.itemName}>
        {item.category.name}
      </Text>

      <Text style={styles.itemQuantity}>
        {item.quantity} {item.unit}
      </Text>
    </View>

    
  ))}
</View>

{/* Assigned Recycler Card */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>
    👷 Assigned Recycler
  </Text>

  {pickup.recycler ? (
    <>
      <Text style={styles.recyclerName}>
        {pickup.recycler.name}
      </Text>

      <Text style={styles.recyclerRole}>
        {pickup.recycler.role}
      </Text>
    </>
  ) : (
    <Text style={styles.recyclerPending}>
      No recycler assigned yet.
    </Text>
  )}
</View>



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

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text,
  },


  card: {
  backgroundColor: colors.card,
  borderRadius: 18,
  padding: 18,
  marginTop: 20,
  elevation: 3,
},

cardTitle: {
  fontSize: 15,
  fontWeight: "600",
  color: colors.subText,
  marginBottom: 8,
},

cardValue: {
  fontSize: 18,
  fontWeight: "700",
  color: colors.text,
},

infoText: {
  fontSize: 16,
  color: colors.subText,
  marginTop: 8,
},

itemRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingVertical: 10,
  borderBottomWidth: 1,
  borderBottomColor: "#F3F4F6",
},

itemName: {
  fontSize: 16,
  fontWeight: "600",
  color: colors.text,
},

itemQuantity: {
  fontSize: 15,
  color: colors.subText,
  fontWeight: "700",
},

statusRow: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 10,
},

statusBadge: {
  marginLeft: 10,
  paddingHorizontal: 12,
  paddingVertical: 5,
  borderRadius: 20,
},

statusText: {
  color: "#fff",
  fontWeight: "700",
  fontSize: 13,
},

pending: {
  backgroundColor: "#F59E0B",
},

completed: {
  backgroundColor: "#16A34A",
},

assigned: {
  backgroundColor: "#2563EB",
},

cancelled: {
  backgroundColor: "#DC2626",
},

pointsValue: {
  fontSize: 30,
  fontWeight: "700",
  color: "#16A34A",
  marginTop: 8,
},

pointsSubtitle: {
  fontSize: 14,
  color: "#6B7280",
  marginTop: 8,
},

recyclerName: {
  fontSize: 20,
  fontWeight: "700",
  color: "#ebeff6",
  marginTop: 8,
},

recyclerRole: {
  fontSize: 15,
  color: "#16A34A",
  marginTop: 4,
  fontWeight: "600",
},

recyclerPending: {
  fontSize: 16,
  color: "#6B7280",
  marginTop: 8,
  fontStyle: "italic",
},
});