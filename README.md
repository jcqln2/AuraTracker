# Grateful Aura Tracker 🌸



A wellness inspoired application built with React Native and Expo. This app allows users to log their daily "aura" /mood, visualize emotional trends over 30 days via `AsyncStorage`, and map their "Happy Memory Spots" using interactive GPS pinning.

---

<img src="screencap.png" alt="App Screenshot" width="300"/>

---

## Features

- **Aura Logging:** A custom grid of buttons mapped to a quantitative wellness spectrum.
- **Reflection Trends:** A dynamic `LineChart` powered by `react-native-chart-kit` showing the last 6 logged entries.
- **Aura Map:** A persistent `MapView` that automatically pins your location when a mood is logged.
- **30-Day Persistence:** Full data retention using `AsyncStorage` to track long-term wellness.
- **Smart Zoom:** A custom "See All" feature using `useRef` to frame all global memories instantly.

---

## Local Build Instructions

Follow these steps to run Grateful Aura Tracker on your local macOS environment:

### 1. Prerequisites

- Ensure Node.js (v22+) is installed.
- Install the Expo Go app on your physical device or have the Xcode iOS Simulator ready.
- Ensure Watchman is installed and running.

### 2. Installation

Navigate to the project directory and install the necessary dependencies:

```bash
cd MyGratitudeApp
npm install
```

### 3. Start the Development Server

Run the following command to start the Metro Bundler. Use the `--clear` flag to ensure a clean cache:

```bash
npx expo start --clear
```

### 4. Launch the App

| Platform | Instructions |
|---|---|
| iOS Simulator | Press `i` in the terminal |
| Android Emulator | Press `a` in the terminal |
| Physical Device | Scan the QR code in your terminal using the Expo Go app |

---

##  Details

| Detail | Info |
|---|---|
| Framework | Expo SDK |
| Icons / Aesthetic | Custom Y2K/Girly theme with `react-native-safe-area-context` for modern notched displays |
| Storage Logic | Asynchronous JSON serialization for coordinate and mood arrays |

---

