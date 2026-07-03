import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen() {
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={["#16a34a", "#15803d", "#166534"]}
      style={styles.container}
    >
      <Animated.View
        style={{
          alignItems: "center",
          opacity,
          transform: [{ scale }],
        }}
      >
        <View style={styles.logo}>
          <Text style={styles.logoText}>🌿</Text>
        </View>

        <Text style={styles.title}>EcoTrack</Text>

        <Text style={styles.subtitle}>
          Smart Waste Management
        </Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  logoText: {
    fontSize: 60,
  },

  title: {
    fontSize: 36,
    color: "white",
    fontWeight: "800",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 18,
    color: "#d1fae5",
  },
});