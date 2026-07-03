import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

interface Props {
  icon: React.ReactNode;
  title: string;
  onPress?: () => void;
}

export default function QuickAction({
  icon,
  title,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        {icon}
      </View>

      <Text style={styles.title}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: 80,
  },

  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#ECFDF5",

    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    marginTop: 10,
    textAlign: "center",
    fontWeight: "600",
    color: "#374151",
    fontSize: 13,
  },
});