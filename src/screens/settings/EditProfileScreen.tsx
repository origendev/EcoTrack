import React, { useState,useEffect } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import useTheme from "../../hooks/useTheme";
import { COLORS } from "../../constants/colors";
import * as ImagePicker from "expo-image-picker";
import { Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function EditProfileScreen() {
    const navigation = useNavigation<any>();
  const { colors } = useTheme();
  const styles = createStyles(colors);
const [image, setImage] = useState<string | null>(null);
  const [name, setName] = useState("Vishaal");
  const [email, setEmail] = useState("vishaal@example.com");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const saveProfile = async () => {
  const profile = {
    name,
    email,
    phone,
    address,
    image,
  };

  await AsyncStorage.setItem(
    "userProfile",
    JSON.stringify(profile)
  );

  Alert.alert(
    "Success",
    "Profile updated successfully."
  );
};
  useEffect(() => {
  loadProfileImage();
}, []);

const loadProfileImage = async () => {
  const savedImage = await AsyncStorage.getItem("profileImage");

  if (savedImage) {
    setImage(savedImage);
  }
};

  const validateAndSave = async () => {
    if (!name.trim()) {
      Alert.alert("Validation", "Please enter your name.");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      Alert.alert("Validation", "Please enter a valid email.");
      return;
    }

    if (phone && phone.length < 10) {
      Alert.alert("Validation", "Phone number should contain at least 10 digits.");
      return;
    }

    const profile = {
  name,
  email,
  phone,
  address,
  image,
};

 await AsyncStorage.setItem(
  "userProfile",
  JSON.stringify(profile)
);

Alert.alert(
  "Success",
  "Profile updated successfully.",
  [
    {
      text: "OK",
      onPress: () => navigation.goBack(),
    },
  ]
);

    // TODO:
    // Save to backend / Clerk later.
  };

  const InputField = ({
    label,
    value,
    onChangeText,
    keyboardType = "default",
    multiline = false,
  }: any) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={[
          styles.input,
          multiline && styles.multilineInput,
        ]}
        placeholder={`Enter ${label}`}
        placeholderTextColor={colors.subText}
        keyboardType={keyboardType}
        multiline={multiline}
      />
    </View>
  );

  const pickImage = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    alert("Gallery permission is required!");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });

  if (!result.canceled) {
    const selectedImage = result.assets[0].uri;

setImage(selectedImage);

await AsyncStorage.setItem(
  "profileImage",
  selectedImage
);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatarContainer}>
         {image ? (
  <Image
    source={{ uri: image }}
    style={styles.avatar}
  />
) : (
  <View style={styles.avatar}>
    <Ionicons
      name="person"
      size={52}
      color="#fff"
    />
  </View>
)}
          <TouchableOpacity
  style={styles.cameraButton}
  onPress={pickImage}
>
            <Ionicons
              name="camera"
              size={18}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>
          Edit Profile
        </Text>

        <Text style={styles.subtitle}>
          Keep your profile information up to date.
        </Text>

        <InputField
          label="Full Name"
          value={name}
          onChangeText={setName}
        />

        <InputField
          label="Email"
          value={email}
          keyboardType="email-address"
          onChangeText={setEmail}
        />

        <InputField
          label="Phone Number"
          value={phone}
          keyboardType="phone-pad"
          onChangeText={setPhone}
        />

        <InputField
          label="Pickup Address"
          value={address}
          multiline
          onChangeText={setAddress}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={validateAndSave}
        >
          <Text style={styles.saveButtonText}>
            Save Changes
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
      padding: 24,
      paddingBottom: 40,
      alignItems: "center",
    },

    avatarContainer: {
      marginTop: 20,
      marginBottom: 25,
    },

    avatar: {
      width: 110,
      height: 110,
      borderRadius: 55,
      backgroundColor: COLORS.primary,
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden",
    },

    cameraButton: {
      position: "absolute",
      bottom: 0,
      right: 0,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "#222",
      justifyContent: "center",
      alignItems: "center",
    },

    title: {
      fontSize: 30,
      fontWeight: "800",
      color: colors.text,
    },

    subtitle: {
      marginTop: 8,
      color: colors.subText,
      textAlign: "center",
      marginBottom: 30,
      fontSize: 15,
    },

    field: {
      width: "100%",
      marginBottom: 18,
    },

    label: {
      fontSize: 15,
      color: colors.text,
      marginBottom: 8,
      fontWeight: "600",
    },

    input: {
      backgroundColor: colors.card,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 14,
      color: colors.text,
      fontSize: 15,
      borderWidth: 1,
      borderColor: colors.border,
    },

    multilineInput: {
      minHeight: 100,
      textAlignVertical: "top",
    },

    saveButton: {
      marginTop: 16,
      width: "100%",
      backgroundColor: COLORS.primary,
      paddingVertical: 16,
      borderRadius: 16,
      alignItems: "center",
    },

    saveButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
    },
  });