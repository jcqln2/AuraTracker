// StAuth10244: I Jacqueline Robinson, 000967585 certify that this material is my original work.
// No other person's work has been used without due acknowledgement.

import { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import MapView from "react-native-maps";

const moodValues = {
  "burnt out": -2,
  sad: -2,
  annoyed: -1,
  tired: -1,
  curious: 0,
  open: 0,
  optimistic: 1,
  joyful: 2,
  empowered: 2,
};

export default function App() {
  const [moodHistory, setMoodHistory] = useState([0, 0, 0]);

  const addMood = (moodName) => {
    const value = moodValues[moodName];
    setMoodHistory((prev) => [...prev.slice(-5), value]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Wellness Tracker</Text>

      {/* SECTION 1: MOOD LOGGING (Should be visible first) */}
      <View style={styles.section}>
        <Text style={styles.title}>How are you feeling?</Text>
        <View style={styles.moodGrid}>
          {Object.keys(moodValues).map((mood) => (
            <TouchableOpacity
              key={mood}
              style={styles.moodButton}
              onPress={() => addMood(mood)}
            >
              <Text style={styles.moodButtonText}>{mood}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <LineChart
          data={{
            labels: moodHistory.map((_, i) => (i + 1).toString()),
            datasets: [{ data: moodHistory }],
          }}
          width={Dimensions.get("window").width - 70}
          height={180}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      {/* SECTION 2: MAP */}
      <View style={styles.section}>
        <Text style={styles.title}>Gratitude Map</Text>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 43.2387,
            longitude: -79.8881,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        />
      </View>
    </ScrollView>
  );
}

const chartConfig = {
  backgroundGradientFrom: "#fff0f5",
  backgroundGradientTo: "#ffe4e1",
  color: (opacity = 1) => `rgba(219, 112, 147, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff5f7" },
  content: { padding: 20, paddingBottom: 60 },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    color: "#db7093",
  },
  section: {
    marginVertical: 15,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
    color: "#db7093",
  },
  moodGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 15,
  },
  moodButton: {
    backgroundColor: "#ffe4e1",
    padding: 8,
    borderRadius: 15,
    margin: 4,
    borderWidth: 1,
    borderColor: "#ffb6c1",
  },
  moodButtonText: { fontSize: 12, color: "#db7093", fontWeight: "bold" },
  map: { width: "100%", height: 200, borderRadius: 15 },
  chart: { borderRadius: 16, marginTop: 10, alignSelf: "center" },
});
