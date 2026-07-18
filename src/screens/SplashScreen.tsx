import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from "react-native";

export default function SplashScreen() {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const leaf1Y = useRef(new Animated.Value(-120)).current;
  const leaf2Y = useRef(new Animated.Value(-180)).current;
  const leaf3Y = useRef(new Animated.Value(-150)).current;

  const leaf1Rotate = useRef(new Animated.Value(0)).current;
  const leaf2Rotate = useRef(new Animated.Value(0)).current;
  const leaf3Rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),

      Animated.timing(leaf1Y, {
        toValue: 800,
        duration: 5000,
        useNativeDriver: true,
      }),

      Animated.timing(leaf2Y, {
        toValue: 800,
        duration: 6200,
        useNativeDriver: true,
      }),

      Animated.timing(leaf3Y, {
        toValue: 800,
        duration: 5600,
        useNativeDriver: true,
      }),

      Animated.loop(
        Animated.timing(leaf1Rotate, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        })
      ),

      Animated.loop(
        Animated.timing(leaf2Rotate, {
          toValue: 1,
          duration: 2200,
          useNativeDriver: true,
        })
      ),

      Animated.loop(
        Animated.timing(leaf3Rotate, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ),
    ]).start();
  }, []);

  const rotate1 = leaf1Rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const rotate2 = leaf2Rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "-360deg"],
  });

  const rotate3 = leaf3Rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      {/* Falling Leaves */}

      <Animated.Text
        style={[
          styles.leaf,
          {
            left: 40,
            transform: [
              { translateY: leaf1Y },
              { rotate: rotate1 },
            ],
          },
        ]}
      >
        🍃
      </Animated.Text>

      <Animated.Text
        style={[
          styles.leaf,
          {
            right: 50,
            fontSize: 24,
            transform: [
              { translateY: leaf2Y },
              { rotate: rotate2 },
            ],
          },
        ]}
      >
        🍃
      </Animated.Text>

      <Animated.Text
        style={[
          styles.leaf,
          {
            left: 180,
            fontSize: 18,
            transform: [
              { translateY: leaf3Y },
              { rotate: rotate3 },
            ],
          },
        ]}
      >
        🍃
      </Animated.Text>

      <Animated.View
        style={{
          alignItems: "center",
          opacity,
          transform: [{ scale }],
        }}
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logo}>🌿</Text>
        </View>

        <Text style={styles.title}>EcoTrack</Text>

        <Text style={styles.subtitle}>
          Smart Waste Management
        </Text>

        <Text style={styles.tagline}>
          Building a Cleaner & Greener Future
        </Text>

        <ActivityIndicator
          size="small"
          color="#16A34A"
          style={{ marginTop: 35 }}
        />
      </Animated.View>

      <Text style={styles.version}>
        Version 1.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  leaf: {
    position: "absolute",
    top: -30,
    fontSize: 22,
    opacity: 0.8,
  },

  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,

    shadowColor: "#16A34A",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 12,
  },

  logo: {
    fontSize: 60,
  },

  title: {
    fontSize: 40,
    fontWeight: "900",
    color: "#111827",
    letterSpacing: 0.5,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 18,
    color: "#16A34A",
    fontWeight: "700",
  },

  tagline: {
    marginTop: 8,
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    paddingHorizontal: 40,
  },

  version: {
    position: "absolute",
    bottom: 40,
    color: "#9CA3AF",
    fontSize: 13,
  },
});