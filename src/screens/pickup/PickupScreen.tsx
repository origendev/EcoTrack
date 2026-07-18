import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import api from "../../api/api";
import useTheme from "../../hooks/useTheme";
export default function PickupScreen() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedSlot, setSelectedSlot] = useState("8 AM - 10 AM");
    const [selectedWaste, setSelectedWaste] = useState<string[]>([])
    const [address, setAddress] = useState("");
    const { colors } = useTheme();
const styles = createStyles(colors);
    const [wasteTypes, setWasteTypes] = useState<any[]>([]);
    const [wasteDetails, setWasteDetails] = useState<{
  [key: string]: {
    quantity: string;
    unit: string;
  };
}>({});
    

  const timeSlots = [
  "8 AM - 10 AM",
  "10 AM - 12 PM",
  "12 PM - 2 PM",
  "2 PM - 4 PM",
  "4 PM - 6 PM",
];



const getWasteIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "plastic":
      return "cube-outline";

    case "paper":
      return "document-text-outline";

    case "glass":
      return "wine-outline";

    case "metal":
      return "construct-outline";

    case "organic":
      return "leaf-outline";

    case "e-waste":
    case "ewaste":
      return "desktop-outline";

    case "battery":
      return "battery-half-outline";

    case "textile":
    case "textiles":
    case "clothes":
      return "shirt-outline";

    default:
      return "leaf-outline";
  }
};
const dates = Array.from({ length: 4 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);

  return {
    day: date.toLocaleDateString("en-US", {
      weekday: "short",
    }),
    date: date.getDate(),
    month: date.toLocaleDateString("en-US", {
      month: "short",
    }),
    fullDate: date,
  };
});

const [region, setRegion] = useState({
  latitude: 13.0827,
  longitude: 80.2707,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
});
const [submitting, setSubmitting] = useState(false);
useEffect(() => {
  (async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Please allow location access to use your current location."
      );
      return;
    }

   

    const location = await Location.getCurrentPositionAsync({});

    setRegion({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  })();
}, []);
useEffect(() => {
  const loadCategories = async () => {
    try {
      const res = await api.get("/categories");

      setWasteTypes(res.data);

      console.log("Categories:", res.data);
    } catch (err) {
      console.log("Failed to load categories:", err);
    }
  };

  loadCategories();
}, []);
const toggleWaste = (type: string) => {
  if (selectedWaste.includes(type)) {
    setSelectedWaste(selectedWaste.filter((item) => item !== type));

    setWasteDetails((prev) => {
      const updated = { ...prev };
      delete updated[type];
      return updated;
    });

  } else {
    setSelectedWaste([...selectedWaste, type]);

    setWasteDetails((prev) => ({
      ...prev,
      [type]: {
        quantity: "",
        unit: "kg",
      },
    }));
  }
};
  
const handleConfirmPickup = async () => {
  setSubmitting(true);

  if (!address.trim()) {
    Alert.alert("Address Required", "Please enter your pickup address.");
    setSubmitting(false);
    return;
  }

  if (selectedWaste.length === 0) {
    Alert.alert("Waste Type Required", "Please select at least one waste type.");
    setSubmitting(false);
    return;
  }

  for (const waste of selectedWaste) {
  if (
    !wasteDetails[waste]?.quantity ||
    Number(wasteDetails[waste].quantity) <= 0
  ) {
    Alert.alert(
      "Quantity Required",
      `Please enter a valid quantity for ${waste}.`
    );

    setSubmitting(false);
    return;
  }
}
const items = selectedWaste.map((name) => {
  const category = wasteTypes.find((item) => item.name === name);

  return {
    categoryId: category?.id,
    quantity: Number(wasteDetails[name]?.quantity),
    unit: wasteDetails[name]?.unit,
  };
});
  try {
    
  const response = await api.post("/pickups", {
    address,
    lat: region.latitude,
    lng: region.longitude,

   scheduledDate: selectedDate.toISOString(),
    timeSlot: selectedSlot,

    items,
  });

  console.log("Pickup Created:", response.data);

  Alert.alert(
    "Success 🎉",
    "Your pickup has been scheduled successfully."
  );
setSubmitting(false);
} catch (err: any) {
  setSubmitting(false);
  console.log("Pickup Error:", err.response?.data || err);

  Alert.alert(
    "Error",
    err.response?.data?.error || "Failed to schedule pickup."
  );
}
};
    return (
    
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        <Text style={styles.heading}>
          Schedule Pickup
        </Text>

        {/* Address */}

        <Text style={styles.label}>
          Pickup Address
        </Text>

      <TextInput
  placeholder="Enter your full address"
  style={styles.input}
  placeholderTextColor="#9CA3AF"
  value={address}
  onChangeText={setAddress}
/>
<Text style={styles.label}>
  Pickup Location
</Text>

<MapView
  style={styles.map}
  region={region}
  mapType="standard"
  loadingEnabled={true}
>
  <Marker coordinate={region} />
</MapView>

{/* Date */}

<Text style={styles.label}>
  Select Date
</Text>

<View style={styles.dateRow}>

{dates.map((item) => (
  <TouchableOpacity
    key={item.date}
    style={[
      styles.dateCard,
      selectedDate.toDateString() === item.fullDate.toDateString() && styles.activeDate,
    ]}
    onPress={() => setSelectedDate(item.fullDate)}
  >
    <Text
      style={
        selectedDate.toDateString() === item.fullDate.toDateString()
          ? styles.activeDay
          : styles.day
      }
    >
      {item.day}
    </Text>

    <Text
      style={
         selectedDate.toDateString() === item.fullDate.toDateString()
          ? styles.activeNumber
          : styles.number
      }
    >
      {item.date}
    </Text>

    <Text
      style={{
        color:
          selectedDate.toDateString() === item.fullDate.toDateString()
            ? "#FFFFFF"
            : "#6B7280",
        fontSize: 12,
        marginTop: 2,
      }}
    >
      {item.month}
    </Text>
  </TouchableOpacity>
))}

</View>

{/* Time Slot */}

<Text style={styles.label}>
  Select Time Slot
</Text>

<View style={styles.slotContainer}>

  {timeSlots.map((slot) => (

    <TouchableOpacity
      key={slot}
      style={[
        styles.slotButton,
        selectedSlot === slot && styles.activeSlot,
      ]}
      onPress={() => setSelectedSlot(slot)}
    >

      <Text
        style={
          selectedSlot === slot
            ? styles.activeSlotText
            : styles.slotText
        }
      >
        {slot}
      </Text>

    </TouchableOpacity>

  ))}

</View>


{/* Waste Types */}

<Text style={styles.label}>
  Select Waste Types
</Text>

<View style={styles.wasteContainer}>

  {wasteTypes.map((item) => {

    const selected = selectedWaste.includes(item.name);

    return (

      <TouchableOpacity
        key={item.name}
        style={[
          styles.wasteCard,
          selected && styles.selectedWaste,
        ]}
        onPress={() => toggleWaste(item.name)}
      >

<Ionicons
  name={getWasteIcon(item.name) as any}
  size={30}
  color={COLORS.primary}
/>
{selected && (
  <View
    style={{
      position: "absolute",
      top: 8,
      right: 8,
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: COLORS.primary,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Ionicons
      name="checkmark"
      size={14}
      color="#FFFFFF"
    />
  </View>
)}

<Text style={styles.wasteText}>
  {item.name}
</Text>
{selected && (
  <View style={{ width: "100%", marginTop: 12 }}>
    <TextInput
      placeholder="Quantity"
      keyboardType="numeric"
      style={{
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 10,
        padding: 10,
        marginBottom: 8,
        backgroundColor: "#FFFFFF",
      }}
      value={wasteDetails[item.name]?.quantity}
      onChangeText={(text) =>
        setWasteDetails((prev) => ({
          ...prev,
          [item.name]: {
            ...prev[item.name],
            quantity: text,
          },
        }))
      }
    />

    <TouchableOpacity
      style={{
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 10,
        padding: 10,
        backgroundColor: "#FFFFFF",
      }}
      onPress={() =>
        setWasteDetails((prev) => ({
          ...prev,
          [item.name]: {
            ...prev[item.name],
            unit:
              prev[item.name]?.unit === "kg"
                ? "pcs"
                : "kg",
          },
        }))
      }
    >
      <Text style={{ textAlign: "center" }}>
        {wasteDetails[item.name]?.unit}
      </Text>
    </TouchableOpacity>
  </View>
)}

      </TouchableOpacity>

    );

  })}

</View>

{/* Confirm Button */}
<TouchableOpacity
  style={styles.confirmButton}
  onPress={handleConfirmPickup}
  disabled={submitting}
>

  {submitting ? (
  <ActivityIndicator color="#FFFFFF" />
) : (
  <Text style={styles.confirmText}>
    Confirm Pickup
  </Text>
)}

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
    paddingBottom: 40,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 28,
  },

  label: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 10,
  },

  input: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    color: colors.text,
  },


  dateRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 12,
  marginBottom: 28,
},

dateCard: {
  width: 70,
  height: 90,
  borderRadius: 18,
  backgroundColor: colors.card,

  justifyContent: "center",
  alignItems: "center",

  borderWidth: 1,
  borderColor: "#E5E7EB",
},

activeDate: {
  backgroundColor: COLORS.primary,
  borderColor: COLORS.primary,
},

day: {
  color: colors.subText,
  fontSize: 15,
},

number: {
  fontSize: 28,
  fontWeight: "700",
  color: colors.text,
  marginTop: 6,
},

activeDay: {
  color: "#FFFFFF",
  fontSize: 15,
},

activeNumber: {
  color: "#FFFFFF",
  fontSize: 28,
  fontWeight: "700",
  marginTop: 6,
},

slotContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  gap: 12,          // React Native 0.71+
  marginTop: 12,
  marginBottom: 28,
},
slotButton: {
  width: "48%",
  backgroundColor: colors.card,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 18,
  paddingVertical: 14,
  justifyContent: "center",
  alignItems: "center",
},
activeSlot: {
  backgroundColor: colors.primary,
  borderColor: colors.primary,
},

slotText: {
  color: colors.text,
  fontWeight: "600",
},

activeSlotText: {
  color: "#FFFFFF",
  fontWeight: "700",
},

wasteContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "flex-start", // 👈 Add this
},
wasteCard: {
  width: "30%",
  backgroundColor: colors.card,
  borderRadius: 18,
  borderWidth: 1,
  borderColor: colors.border,
  paddingVertical: 18,
  alignItems: "center",
  marginBottom: 14,

  alignSelf: "flex-start", // 👈 Add this
},
selectedWaste: {
  borderColor: colors.primary,
  borderWidth: 2,
  backgroundColor: "#ECFDF5",
},
wasteText: {
  marginTop: 10,
  fontSize: 14,
  fontWeight: "600",
  color: colors.text,
  textAlign: "center",
},

confirmButton: {
  backgroundColor: COLORS.primary,
  height: 58,
  borderRadius: 18,

  justifyContent: "center",
  alignItems: "center",

  marginTop: 12,
  marginBottom: 40,
},

confirmText: {
  color: "#FFFFFF",
  fontSize: 18,
  fontWeight: "700",
},  
map: {
  width: "100%",
  height: 220,
  borderRadius: 18,
  marginTop: 10,
  marginBottom: 25,
},
});