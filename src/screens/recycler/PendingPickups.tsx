import React, { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import api from "../../api/api";
import useTheme from "../../hooks/useTheme";
import { COLORS } from "../../constants/colors";

export default function PendingPickups() {
  const navigation = useNavigation<any>();
  const { colors } = useTheme();

  const styles = createStyles(colors);

  const [pickups, setPickups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"available" | "mine">("available");

  useEffect(() => {
    fetchPickups();
  }, []);

  const fetchPickups = async () => {
    try {
      setLoading(true);

      const res = await api.get("/pickups");
console.log("Pickups:", res.data);

      const data = Array.isArray(res.data) ? res.data : [];

      setPickups(data);
    } catch (e) {
      console.log(e);
      Alert.alert("Error", "Unable to load pickups");
    } finally {
      setLoading(false);
    }
  };

  const claimPickup = async (id: string) => {
    try {
      await api.patch(`/pickups/${id}`, {
        action: "CLAIM",
      });

      Alert.alert("Success", "Pickup claimed.");

      fetchPickups();
    } catch (err: any) {
      Alert.alert(
        "Failed",
        err?.response?.data?.error || "Unable to claim pickup."
      );
    }
  };

  const completePickup = async (id: string) => {
    try {
      await api.patch(`/pickups/${id}`, {
        action: "COMPLETE",
      });

      Alert.alert("Completed", "Pickup completed.");

      fetchPickups();
    } catch (err: any) {
      Alert.alert(
        "Failed",
        err?.response?.data?.error || "Unable to complete pickup."
      );
    }
  };

  const available = useMemo(
    () => pickups.filter((p) => p.status === "PENDING"),
    [pickups]
  );

  const mine = useMemo(
    () => pickups.filter((p) => p.status === "ASSIGNED"),
    [pickups]
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recycler Hub</Text>

        <TouchableOpacity onPress={fetchPickups}>
          <Ionicons
            name="refresh"
            size={26}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[
            styles.tab,
            tab === "available" && styles.activeTab,
          ]}
          onPress={() => setTab("available")}
        >
          <Text style={styles.tabText}>
            Available ({available.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            tab === "mine" && styles.activeTab,
          ]}
          onPress={() => setTab("mine")}
        >
          <Text style={styles.tabText}>
            My Jobs ({mine.length})
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tab === "available" ? available : mine}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="cube-outline"
              size={60}
              color="gray"
            />
            <Text>No pickups found</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.address}>
              {item.address}
            </Text>

            <Text style={styles.info}>
              {item.timeSlot}
            </Text>

            <Text style={styles.info}>
              {item.status}
            </Text>

            {tab === "available" ? (
              <TouchableOpacity
                style={styles.button}
                onPress={() => claimPickup(item.id)}
              >
                <Text style={styles.buttonText}>
                  Claim Pickup
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: "#059669" },
                ]}
                onPress={() => completePickup(item.id)}
              >
                <Text style={styles.buttonText}>
                  Complete
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    loader: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },

    header: {
      padding: 20,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    title: {
      fontSize: 28,
      fontWeight: "bold",
      color: colors.text,
    },

    tabRow: {
      flexDirection: "row",
      marginHorizontal: 16,
      marginBottom: 10,
    },

    tab: {
      flex: 1,
      padding: 12,
      borderRadius: 10,
      backgroundColor: "#eee",
      marginHorizontal: 4,
      alignItems: "center",
    },

    activeTab: {
      backgroundColor: COLORS.primary,
    },

    tabText: {
      fontWeight: "700",
      color: "#000",
    },

    card: {
      backgroundColor: colors.card,
      borderRadius: 15,
      padding: 15,
      marginBottom: 15,
    },

    address: {
      fontWeight: "700",
      fontSize: 16,
      color: colors.text,
    },

    info: {
      marginTop: 6,
      color: colors.subText,
    },

    button: {
      marginTop: 15,
      backgroundColor: COLORS.primary,
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
    },

    buttonText: {
      color: "#fff",
      fontWeight: "700",
    },

    empty: {
      marginTop: 80,
      justifyContent: "center",
      alignItems: "center",
    },
  });