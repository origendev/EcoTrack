import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";

export default function PlansScreen() {
  const showPlan = (plan: string) => {
    Alert.alert(
      plan,
      "Thank you for your interest!\nThis feature will be available soon."
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        <Text style={styles.heading}>
          EcoTrack Plans
        </Text>

        <Text style={styles.subtitle}>
          Choose the best recycling plan for you.
        </Text>

        {/* FREE */}

        <View style={styles.card}>

          <View style={styles.iconCircle}>
            <Ionicons
              name="leaf"
              size={26}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.planName}>
            Eco Basic
          </Text>

          <Text style={styles.price}>
            ₹0 / month
          </Text>

          <Text style={styles.feature}>✓ 4 pickups per month</Text>
          <Text style={styles.feature}>✓ Standard waste categories</Text>
          <Text style={styles.feature}>✓ Earn EcoPoints</Text>
          <Text style={styles.feature}>✓ Email Support</Text>

          <TouchableOpacity
            style={styles.currentButton}
            onPress={() => showPlan("Eco Basic")}
          >
            <Text style={styles.buttonText}>
              Current Plan
            </Text>
          </TouchableOpacity>

        </View>

        {/* PREMIUM */}

        <View style={styles.card}>

          <View style={styles.iconCircle}>
            <Ionicons
              name="star"
              size={26}
              color="#F59E0B"
            />
          </View>

          <Text style={styles.planName}>
            Eco Premium
          </Text>

          <Text style={styles.price}>
            ₹199 / month
          </Text>

          <Text style={styles.feature}>✓ Unlimited pickups</Text>
          <Text style={styles.feature}>✓ Priority pickup</Text>
          <Text style={styles.feature}>✓ 2× EcoPoints</Text>
          <Text style={styles.feature}>✓ Monthly Reports</Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => showPlan("Eco Premium")}
          >
            <Text style={styles.buttonText}>
              Upgrade
            </Text>
          </TouchableOpacity>

        </View>

        {/* BUSINESS */}

        <View style={styles.card}>

          <View style={styles.iconCircle}>
            <Ionicons
              name="business"
              size={26}
              color="#2563EB"
            />
          </View>

          <Text style={styles.planName}>
            Business Pro
          </Text>

          <Text style={styles.price}>
            ₹499 / month
          </Text>

          <Text style={styles.feature}>✓ Unlimited pickups</Text>
          <Text style={styles.feature}>✓ Sustainability reports</Text>
          <Text style={styles.feature}>✓ Dedicated support</Text>
          <Text style={styles.feature}>✓ Analytics Dashboard</Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => showPlan("Business Pro")}
          >
            <Text style={styles.buttonText}>
              Contact Sales
            </Text>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#F8FAFC",
  },

  content:{
    padding:20,
    paddingBottom:40,
  },

  heading:{
    fontSize:34,
    fontWeight:"700",
    color:"#111827",
  },

  subtitle:{
    color:"#6B7280",
    fontSize:16,
    marginTop:8,
    marginBottom:25,
  },

  card:{
    backgroundColor:"#fff",
    borderRadius:20,
    padding:22,
    marginBottom:22,
    elevation:3,
  },

  iconCircle:{
    width:55,
    height:55,
    borderRadius:28,
    backgroundColor:"#ECFDF5",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:18,
  },

  planName:{
    fontSize:24,
    fontWeight:"700",
  },

  price:{
    fontSize:28,
    color:COLORS.primary,
    fontWeight:"700",
    marginVertical:15,
  },

  feature:{
    fontSize:16,
    marginBottom:10,
    color:"#374151",
  },

  currentButton:{
    marginTop:20,
    backgroundColor:"#6B7280",
    padding:15,
    borderRadius:14,
    alignItems:"center",
  },

  primaryButton:{
    marginTop:20,
    backgroundColor:COLORS.primary,
    padding:15,
    borderRadius:14,
    alignItems:"center",
  },

  buttonText:{
    color:"#fff",
    fontWeight:"700",
    fontSize:17,
  }

});