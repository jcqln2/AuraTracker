// StAuth10244: I Jacqueline Robinson, 000967585 certify that this material is my original work.
// No other person's work has been used without due acknowledgement.
// I have not made my work available to anyone else.

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Mapping qualitative feelings to a quantitative spectrum for the Aura Chart
const moodValues = {
  joyful: 2,
  optimistic: 1,
  curious: 0,
  tired: -1,
  "burnt out": -2,
};

export default function App() {
  const [markers, setMarkers] = useState([]);
  const [moodHistory, setMoodHistory] = useState([0, 0, 0, 0, 0, 0]);
  const mapRef = useRef(null);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      const savedMarkers = await AsyncStorage.getItem("@map_markers");
      if (savedMarkers) setMarkers(JSON.parse(savedMarkers));

      const savedMoods = await AsyncStorage.getItem("@mood_history");
      if (savedMoods) setMoodHistory(JSON.parse(savedMoods));
    } catch (e) {
      console.error("Failed to load persistent data.");
    }
  };

  // Improved Zoom Logic: Fits the screen and UNLOCKS the map for further zooming
  const zoomToFit = () => {
    if (markers.length > 0 && mapRef.current) {
      const coordinates = markers.map((m) => m.coordinate);
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 100, right: 100, bottom: 100, left: 100 },
        animated: true,
      });

      // Ensures the simulator/phone allows manual zooming immediately after
      mapRef.current.setNativeProps({ scrollEnabled: true, zoomEnabled: true });
    } else {
      Alert.alert(
        "No Auras Logged",
        "Log a mood or tap the map to add a spot first!",
      );
    }
  };

  const addMoodAndPin = async (moodName) => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Location is required to map your aura.",
        );
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const value = moodValues[moodName];

      const newPin = {
        id: Date.now().toString(),
        coordinate: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        title: `${moodName.toUpperCase()} Aura`,
      };

      const updatedMarkers = [...markers, newPin];
      const updatedMoods = [...moodHistory.slice(-29), value];

      setMarkers(updatedMarkers);
      setMoodHistory(updatedMoods);

      await AsyncStorage.setItem(
        "@map_markers",
        JSON.stringify(updatedMarkers),
      );
      await AsyncStorage.setItem("@mood_history", JSON.stringify(updatedMoods));
    } catch (e) {
      Alert.alert("Error", "Could not capture aura location.");
    }
  };

  const addManualPin = async (coordinate) => {
    const newPin = {
      id: Date.now().toString(),
      coordinate: coordinate,
      title: "Grateful Memory",
    };
    const updatedMarkers = [...markers, newPin];
    setMarkers(updatedMarkers);
    await AsyncStorage.setItem("@map_markers", JSON.stringify(updatedMarkers));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.header}>Grateful Aura Tracker</Text>

          <View style={styles.section}>
            <Text style={styles.title}>What is your mood today?</Text>
            <View style={styles.moodGrid}>
              {Object.keys(moodValues).map((mood) => (
                <TouchableOpacity
                  key={mood}
                  style={styles.moodButton}
                  onPress={() => addMoodAndPin(mood)}
                >
                  <Text style={styles.moodButtonText}>{mood}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.title}>Mood Reflection Trends</Text>
            <LineChart
              data={{
                labels: ["1", "2", "3", "4", "5", "Now"],
                datasets: [{ data: moodHistory.slice(-6) }],
              }}
              width={Dimensions.get("window").width - 70}
              height={180}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>

          <View style={styles.section}>
            <View style={styles.row}>
              <Text style={styles.title}>Mood Map</Text>
              <TouchableOpacity style={styles.zoomButton} onPress={zoomToFit}>
                <Text style={styles.zoomButtonText}>🔍 See All Moods</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.helperText}>
              Tap the map to pin a grateful memory!
            </Text>
            <MapView
              ref={mapRef}
              style={styles.map}
              initialRegion={{
                latitude: 43.2387, // Hamilton / Mohawk College
                longitude: -79.8881,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
              onPress={(e) => addManualPin(e.nativeEvent.coordinate)}
            >
              {markers.map((m) => (
                <Marker
                  key={m.id}
                  coordinate={m.coordinate}
                  title={m.title}
                  pinColor="#ff69b4"
                />
              ))}
            </MapView>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const chartConfig = {
  backgroundGradientFrom: "#fff0f5",
  backgroundGradientTo: "#ffe4e1",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(219, 112, 147, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  propsForDots: { r: "6", strokeWidth: "2", stroke: "#db7093" },
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff0f5" },
  container: { flex: 1 },
  content: { padding: 20 },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#ff69b4",
    marginBottom: 20,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 15,
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#db7093",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  title: { fontSize: 18, fontWeight: "700", color: "#db7093" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  zoomButton: {
    backgroundColor: "#db7093",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  zoomButtonText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  helperText: {
    fontSize: 12,
    color: "#db7093",
    marginBottom: 10,
    fontStyle: "italic",
  },
  moodGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  moodButton: {
    backgroundColor: "#FFDEF2",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    margin: 5,
    borderWidth: 1,
    borderColor: "#FFB6C1",
  },
  moodButtonText: {
    color: "#D02090",
    fontWeight: "bold",
    fontSize: 13,
    textTransform: "capitalize",
  },
  map: { width: "100%", height: 240, borderRadius: 20 },
  chart: { borderRadius: 20, alignSelf: "center" },
});
