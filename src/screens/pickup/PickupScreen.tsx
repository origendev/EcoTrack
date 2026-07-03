import React, { useState } from "react";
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

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";
import MapView, { Marker } from "react-native-maps";

export default function PickupScreen() {
    const [selectedDate, setSelectedDate] = useState(21);
    const [selectedSlot, setSelectedSlot] = useState("8 AM - 10 AM");
    const [selectedWaste, setSelectedWaste] = useState<string[]>([])
    const [address, setAddress] = useState("");
  const timeSlots = [
  "8 AM - 10 AM",
  "10 AM - 12 PM",
  "12 PM - 2 PM",
  "2 PM - 4 PM",
  "4 PM - 6 PM",
];

const wasteTypes = [
  {
    name: "Organic",
    icon: "leaf",
    color: "#16A34A",
  },
  {
    name: "Plastic",
    icon: "water",
    color: "#2563EB",
  },
  {
    name: "Paper",
    icon: "document-text",
    color: "#D97706",
  },
  {
    name: "Metal",
    icon: "cube",
    color: "#4B5563",
  },
  {
    name: "Glass",
    icon: "flask",
    color: "#0891B2",
  },
];

const [region, setRegion] = useState({
  latitude: 13.0827,
  longitude: 80.2707,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
});

const toggleWaste = (type: string) => {
  if (selectedWaste.includes(type)) {
    setSelectedWaste(selectedWaste.filter((item) => item !== type));    
  } else {
    setSelectedWaste([...selectedWaste, type]);
  }
};
  

const handleConfirmPickup = () => {

  if (!address.trim()) {
    Alert.alert(
      "Address Required",
      "Please enter your pickup address."
    );
    return;
  }

  if (selectedWaste.length === 0) {
    Alert.alert(
      "Waste Type Required",
      "Please select at least one waste type."
    );
    return;
  }

  Alert.alert(
    "🎉 Pickup Scheduled",
    `Address: ${address}

Date: ${selectedDate}

Time: ${selectedSlot}

Waste: ${selectedWaste.join(", ")}`
  );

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
  initialRegion={region}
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

  <TouchableOpacity
    style={[
      styles.dateCard,
      selectedDate === 21 && styles.activeDate,
    ]}
    onPress={() => setSelectedDate(21)}
  >
    <Text style={selectedDate === 21 ? styles.activeDay : styles.day}>
      Tue
    </Text>
    <Text style={selectedDate === 21 ? styles.activeNumber : styles.number}>
      21
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.dateCard,
      selectedDate === 22 && styles.activeDate,
    ]}
    onPress={() => setSelectedDate(22)}
  >
    <Text style={selectedDate === 22 ? styles.activeDay : styles.day}>
      Wed
    </Text>
    <Text style={selectedDate === 22 ? styles.activeNumber : styles.number}>
      22
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.dateCard,
      selectedDate === 23 && styles.activeDate,
    ]}
    onPress={() => setSelectedDate(23)}
  >
    <Text style={selectedDate === 23 ? styles.activeDay : styles.day}>
      Thu
    </Text>
    <Text style={selectedDate === 23 ? styles.activeNumber : styles.number}>
      23
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.dateCard,
      selectedDate === 24 && styles.activeDate,
    ]}
    onPress={() => setSelectedDate(24)}
  >
    <Text style={selectedDate === 24 ? styles.activeDay : styles.day}>
      Fri
    </Text>
    <Text style={selectedDate === 24 ? styles.activeNumber : styles.number}>
      24
    </Text>
  </TouchableOpacity>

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
  name={item.icon as any}
  size={30}
  color={item.color}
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

      </TouchableOpacity>

    );

  })}

</View>

{/* Confirm Button */}
<TouchableOpacity
  style={styles.confirmButton}
  onPress={handleConfirmPickup}
>

  <Text style={styles.confirmText}>
    Confirm Pickup
  </Text>

</TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 28,
  },

  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    color: "#111827",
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
  backgroundColor: "#FFFFFF",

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
  color: "#6B7280",
  fontSize: 15,
},

number: {
  fontSize: 28,
  fontWeight: "700",
  color: "#111827",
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
  justifyContent: "space-between",
  marginTop: 12,
  marginBottom: 28,
},
slotButton: {
  width: "47%",
  backgroundColor: "#FFFFFF",
  borderWidth: 1,
  borderColor: "#E5E7EB",
  borderRadius: 18,
  paddingVertical: 14,
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 12,
},

activeSlot: {
  backgroundColor: COLORS.primary,
  borderColor: COLORS.primary,
},

slotText: {
  color: "#111827",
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
  marginTop: 12,
  marginBottom: 30,
},

wasteCard: {
  width: "30%",
  backgroundColor: "#FFFFFF",
  borderRadius: 18,
  borderWidth: 1,
  borderColor: "#E5E7EB",
  paddingVertical: 18,
  alignItems: "center",
  marginBottom: 14,
},

selectedWaste: {
  borderColor: COLORS.primary,
  borderWidth: 2,
  backgroundColor: "#ECFDF5",
},

wasteText: {
  marginTop: 10,
  fontSize: 14,
  fontWeight: "600",
  color: "#374151",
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