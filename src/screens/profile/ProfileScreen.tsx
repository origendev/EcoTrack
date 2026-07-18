import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import { useClerk, useUser } from "@clerk/clerk-expo";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import api from "../../api/api";
import useTheme from "../../hooks/useTheme";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen() {
  const { signOut } = useClerk();
  const { user } = useUser();
  const navigation = useNavigation<any>();
  const { colors } = useTheme();
  const styles = createStyles(colors);
const [image, setImage] = useState<string | null>(null);

React.useEffect(() => {
  loadProfileImage();
}, []);

const loadProfileImage = async () => {
  const savedImage = await AsyncStorage.getItem("profileImage");

  if (savedImage) {
    setImage(savedImage);
  }
};

  function MenuItem({
  icon,
  title,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={icon}
        size={24}
        color={COLORS.primary}
      />

      <Text style={styles.menuText}>
        {title}
      </Text>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#9CA3AF"
      />
    </TouchableOpacity>
  );
}
  const [userPoints, setUserPoints] = React.useState(0);
const [pickupCount, setPickupCount] = React.useState(0);
useFocusEffect(
  React.useCallback(() => {
    const loadProfileData = async () => {
      try {
        const [profileRes, pickupsRes] = await Promise.all([
          api.get("/profile"),
          api.get("/pickups"),
        ]);

        setUserPoints(profileRes.data.points);
        setPickupCount(pickupsRes.data.length);
      } catch (err) {
        console.log("Profile Load Error:", err);
      }
    };

    loadProfileData();

    return () => {};
  }, [])
);
 
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
         
          onPress: async () => {
  await signOut();


},
        },
        
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
       <View style={styles.profileCard}>
  <View style={styles.avatar}>
   {image ? (
  <Image
    source={{ uri: image }}
    style={styles.avatarImage}
    resizeMode="cover"
  />
) : user?.imageUrl ? (
  <Image
    source={{ uri: user.imageUrl }}
    style={styles.avatarImage}
    resizeMode="cover"
  />
) : (
  <Ionicons
    name="person"
    size={60}
    color="#fff"
  />
)}
  </View>

  <Text style={styles.name}>
    {user?.fullName ?? "User"}
  </Text>

  <Text style={styles.email}>
    {user?.primaryEmailAddress?.emailAddress}
  </Text>
</View>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
  {pickupCount}
</Text>
            <Text style={styles.statLabel}>Pickups</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
  {userPoints}
</Text>
            <Text style={styles.statLabel}>EcoPoints</Text>
          </View>
        </View>

<MenuItem
  icon="person-circle"
  title="Edit Profile"
  onPress={() => navigation.navigate("EditProfile")}
/>

<MenuItem
  icon="notifications"
  title="Notifications"
  onPress={() => navigation.navigate("Notifications")}
/>


<MenuItem
  icon="help-circle"
  title="Help & Support"
  onPress={() =>
    Alert.alert(
      "Help & Support",
      "Email: support@ecotrack.com\nPhone: +91 98765 43210"
    )
  }
/>

<MenuItem
  icon="settings"
  title="Settings"
  onPress={() => navigation.navigate("Settings")}
/>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={22}
            color="#fff"
          />

          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>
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

  profileCard: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

 avatar: {
  width: 90,
  height: 90,
  borderRadius: 45,
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
  backgroundColor: "#F3F4F6",
},

avatarImage: {
  width: "100%",
  height: "100%",
},

  name: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 15,
    color: colors.text,
  },

  email: {
    color: colors.subText,
    marginTop: 5,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  statCard: {
    width: "48%",
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    elevation: 3,
  },

  statNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.primary,
  },

  statLabel: {
    color: colors.subText,
    marginTop: 5,
  },

  menuItem: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 17,
    fontWeight: "600",
    color: colors.text,
  },

  logoutButton: {
    marginTop: 20,
    backgroundColor: "#EF4444",
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    marginLeft: 10,
  },




});