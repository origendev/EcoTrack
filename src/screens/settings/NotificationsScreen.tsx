import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Switch,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import useTheme from "../../hooks/useTheme";

export default function NotificationsScreen() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [notifications, setNotifications] = useState({
    pickupReminder: true,
    ecoPoints: true,
    rewards: true,
    ecoTips: false,
    appUpdates: true,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const saved = await AsyncStorage.getItem("notificationSettings");

    if (saved) {
      setNotifications(JSON.parse(saved));
    }
  };

  const toggleSwitch = async (
    key: keyof typeof notifications
  ) => {
    const updated = {
      ...notifications,
      [key]: !notifications[key],
    };

    setNotifications(updated);

    await AsyncStorage.setItem(
      "notificationSettings",
      JSON.stringify(updated)
    );
  };

  const NotificationItem = ({
    title,
    value,
    onValueChange,
  }: {
    title: string;
    value: boolean;
    onValueChange: () => void;
  }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>

      <Switch
        value={value}
        onValueChange={onValueChange}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <NotificationItem
          title="Pickup Reminders"
          value={notifications.pickupReminder}
          onValueChange={() =>
            toggleSwitch("pickupReminder")
          }
        />

        <NotificationItem
          title="Eco Points Updates"
          value={notifications.ecoPoints}
          onValueChange={() =>
            toggleSwitch("ecoPoints")
          }
        />

        <NotificationItem
          title="Rewards & Offers"
          value={notifications.rewards}
          onValueChange={() =>
            toggleSwitch("rewards")
          }
        />

        <NotificationItem
          title="Eco Tips"
          value={notifications.ecoTips}
          onValueChange={() =>
            toggleSwitch("ecoTips")
          }
        />

        <NotificationItem
          title="App Updates"
          value={notifications.appUpdates}
          onValueChange={() =>
            toggleSwitch("appUpdates")
          }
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

    item: {
      backgroundColor: colors.card,
      padding: 18,
      borderRadius: 18,
      marginBottom: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    title: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.text,
    },
  });