import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import useTheme from "../../hooks/useTheme";

import { useNavigation } from "@react-navigation/native";
export default function SettingsScreen() {
 const { isDark, toggleTheme, colors } = useTheme();
 const navigation = useNavigation<any>();
 const styles = createStyles(colors);
function SettingsItem({
  icon,
  title,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress?: () => void;
}) {
  
  return (
    <TouchableOpacity
  style={styles.card}
  onPress={onPress}
  activeOpacity={0.7}
>
      <View style={styles.row}>
        <View style={styles.left}>
          <Ionicons
            name={icon}
            size={22}
            color={COLORS.primary}
          />

          <Text style={styles.title}>
            {title}
          </Text>
        </View>

        <Ionicons
  name="chevron-forward"
  size={20}
  color={colors.subText}
/>
      </View>
    </TouchableOpacity>
  );
}
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Settings</Text>

        {/* Appearance */}

        <Text style={styles.sectionTitle}>Appearance</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.left}>
              <Ionicons
                name="moon"
                size={22}
                color={COLORS.primary}
              />

              <Text style={styles.title}>
                Dark Mode
              </Text>
            </View>
<Switch
    value={isDark}
    onValueChange={toggleTheme}
    trackColor={{
        false: "#D1D5DB",
        true: colors.primary,
    }}
/>
          </View>
        </View>    

        {/* About */}

        <Text style={styles.sectionTitle}>
          About
        </Text>

       <SettingsItem
  icon="document-text"
  title="Terms & Conditions"
  onPress={() => navigation.navigate("Terms")}
/>

        <SettingsItem
  icon="shield-checkmark"
  title="Privacy Policy"
  onPress={() => navigation.navigate("PrivacyPolicy")}
/>

        <SettingsItem
  icon="information-circle-outline"
  title="About EcoTrack"
  onPress={() => navigation.navigate("About")}
/>

<SettingsItem
  icon="person"
  title="Edit Profile"
  onPress={() => navigation.navigate("EditProfile")}
/>

        <Text style={styles.version}>
          EcoTrack v1.0.0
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
    },

    heading: {
      fontSize: 34,
      fontWeight: "700",
      color: colors.text,
      marginTop: 20,
      marginBottom: 25,
    },

    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 12,
      marginTop: 15,
      color: colors.subText,
    },

    card: {
      backgroundColor: colors.card,
      borderRadius: 18,
      padding: 18,
      marginBottom: 15,
      elevation: 2,
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    left: {
      flexDirection: "row",
      alignItems: "center",
    },

    title: {
      fontSize: 17,
      fontWeight: "600",
      marginLeft: 15,
      color: colors.text,
    },

    version: {
      textAlign: "center",
      marginTop: 30,
      color: colors.subText,
      fontSize: 15,
    },
  });