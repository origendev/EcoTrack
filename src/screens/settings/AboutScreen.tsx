import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import useTheme from "../../hooks/useTheme";
import { COLORS } from "../../constants/colors";

export default function AboutScreen() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Ionicons
          name="leaf"
          size={80}
          color={COLORS.primary}
        />

        <Text style={styles.title}>
          EcoTrack
        </Text>

        <Text style={styles.subtitle}>
          Making waste recycling simple,
          smart and sustainable.
        </Text>

        <View style={styles.card}>

          <View style={styles.row}>
            <Text style={styles.label}>Version</Text>
            <Text style={styles.value}>1.0.0</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Developed By</Text>
            <Text style={styles.value}>Anonymous</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Platform</Text>
            <Text style={styles.value}>React Native</Text>
          </View>

        </View>

        <Text style={styles.footer}>
          © 2026 EcoTrack
        </Text>

        <Text style={styles.footerSmall}>
          All Rights Reserved
        </Text>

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
      padding: 24,
      alignItems: "center",
      paddingTop: 60,
    },

    title: {
      fontSize: 34,
      fontWeight: "800",
      color: colors.text,
      marginTop: 20,
    },

    subtitle: {
      textAlign: "center",
      color: colors.subText,
      fontSize: 16,
      lineHeight: 24,
      marginTop: 10,
      paddingHorizontal: 10,
    },

    card: {
      width: "100%",
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 20,
      marginTop: 40,
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    label: {
      color: colors.subText,
      fontSize: 16,
    },

    value: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "700",
    },

    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 18,
    },

    footer: {
      marginTop: 40,
      color: colors.text,
      fontWeight: "700",
      fontSize: 15,
    },

    footerSmall: {
      color: colors.subText,
      marginTop: 6,
      fontSize: 14,
    },
  });