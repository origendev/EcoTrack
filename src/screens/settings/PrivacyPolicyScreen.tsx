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

export default function PrivacyPolicyScreen() {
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
          name="shield-checkmark"
          size={72}
          color={COLORS.primary}
        />

        <Text style={styles.heading}>
          Privacy Policy
        </Text>

        <Text style={styles.subHeading}>
          Your privacy matters to us.
        </Text>

        <Section
          title="Information We Collect"
          content="We may collect your name, email address, pickup location, recycling history, and Eco Points to provide our recycling services."
        />

        <Section
          title="How We Use Your Information"
          content="Your information is used to schedule pickups, track recycling progress, award Eco Points, improve our services, and provide customer support."
        />

        <Section
          title="Data Security"
          content="We use appropriate security measures to protect your personal information. Your data is never sold to third parties."
        />

        <Section
          title="Your Rights"
          content="You can request access, correction, or deletion of your personal information by contacting our support team."
        />

        <Section
          title="Contact Us"
          content="For privacy-related questions, contact us at support@ecotrack.app"
        />

        <Text style={styles.footer}>
          Last Updated • July 2026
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