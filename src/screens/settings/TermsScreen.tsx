import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import useTheme from "../../hooks/useTheme";
import { COLORS } from "../../constants/colors";

export default function TermsScreen() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const Section = ({
    title,
    content,
  }: {
    title: string;
    content: string;
  }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardContent}>{content}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Ionicons
          name="document-text"
          size={72}
          color={COLORS.primary}
        />

        <Text style={styles.heading}>
          Terms & Conditions
        </Text>

        <Text style={styles.subHeading}>
          Please read these terms carefully.
        </Text>

        <Section
          title="Acceptance"
          content="By using EcoTrack, you agree to these Terms & Conditions and our Privacy Policy."
        />

        <Section
          title="Using EcoTrack"
          content="You agree to provide accurate information when scheduling pickups and using EcoTrack services."
        />

        <Section
          title="Eco Points"
          content="Eco Points are awarded based on successful recycling activities and have no monetary value."
        />

        <Section
          title="User Responsibilities"
          content="Users are responsible for ensuring recyclable waste is prepared according to local recycling guidelines."
        />

        <Section
          title="Changes"
          content="We may update these Terms & Conditions from time to time. Continued use of EcoTrack indicates acceptance of any changes."
        />

        <Text style={styles.footer}>
          Effective from July 2026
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
      padding: 20,
      paddingBottom: 40,
      alignItems: "center",
    },

    heading: {
      fontSize: 32,
      fontWeight: "800",
      color: colors.text,
      marginTop: 18,
    },

    subHeading: {
      fontSize: 16,
      color: colors.subText,
      marginTop: 8,
      marginBottom: 30,
      textAlign: "center",
    },

    card: {
      width: "100%",
      backgroundColor: colors.card,
      borderRadius: 18,
      padding: 18,
      marginBottom: 16,
    },

    cardTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 10,
    },

    cardContent: {
      fontSize: 15,
      color: colors.subText,
      lineHeight: 24,
    },

    footer: {
      marginTop: 20,
      fontSize: 14,
      color: colors.subText,
    },
  });