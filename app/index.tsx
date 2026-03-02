import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, Vibration, View } from "react-native";

// Define our time constants (in seconds)
const MODES = {
  STUDY: 10 * 60,
  SHORT: 5 * 60,
  LONG: 15 * 60,
};

export default function Index() {
  const [mode, setMode] = useState("STUDY");
  const [secondsLeft, setSecondsLeft] = useState(MODES.STUDY);
  const [isActive, setIsActive] = useState(false);
  const [sessions, setSessions] = useState(0);

  // 1. Handle Timer Finishing
  const handleTimerEnd = useCallback(() => {
    setIsActive(false);
    Vibration.vibrate([500, 500, 500]);

    if (mode === "STUDY") {
      const newSessionCount = sessions + 1;
      setSessions(newSessionCount);
      alert(`Great job! Session ${newSessionCount} complete. Pahulay sa!`);
      // Auto-switch to short break
      changeMode("SHORT");
    } else {
      alert("Break over! Ready to focus?");
      changeMode("STUDY");
    }
  }, [mode, sessions]);

  // 2. The Main Ticking Logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      handleTimerEnd();
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft, handleTimerEnd]);

  // 3. Helper to change modes
  const changeMode = (newMode: "STUDY" | "SHORT" | "LONG") => {
    setIsActive(false);
    setMode(newMode);
    setSecondsLeft(MODES[newMode]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Mode Switcher Tabs */}
      <View style={styles.modeContainer}>
        {["STUDY", "SHORT", "LONG"].map((m) => (
          <TouchableOpacity
            key={m}
            onPress={() => changeMode(m as any)}
            style={[styles.modeBtn, mode === m && styles.activeModeBtn]}
          >
            <Text style={[styles.modeText, mode === m && styles.activeModeText]}>{m.replace("_", " ")}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.timerCircle, { borderColor: mode === "STUDY" ? "#ffd33d" : "#4CAF50" }]}>
        <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
        <Text style={styles.modeLabel}>{mode}</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: isActive ? "#ff4444" : "#ffd33d" }]}
          onPress={() => setIsActive(!isActive)}
        >
          <Text style={[styles.buttonText, { color: isActive ? "#fff" : "#000" }]}>{isActive ? "PAUSE" : "START"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.resetBtn]} onPress={() => changeMode(mode as any)}>
          <Text style={styles.resetText}>RESET</Text>
        </TouchableOpacity>
      </View>

      {/* Session Counter */}
      <View style={styles.sessionBox}>
        <Text style={styles.sessionTitle}>SESSIONS COMPLETED</Text>
        <Text style={styles.sessionCount}>{sessions}</Text>
      </View>

      <Text style={styles.footer}>Pomodoro Pro by AC/AnthonyCo</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1d21", alignItems: "center", justifyContent: "center" },
  modeContainer: { flexDirection: "row", marginBottom: 40, backgroundColor: "#25292e", borderRadius: 20, padding: 5 },
  modeBtn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 15 },
  activeModeBtn: { backgroundColor: "#3a3f44" },
  modeText: { color: "#888", fontWeight: "bold", fontSize: 12 },
  activeModeText: { color: "#ffd33d" },
  timerCircle: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 50,
  },
  timerText: { fontSize: 70, fontWeight: "bold", color: "#fff" },
  modeLabel: { color: "#888", letterSpacing: 2, fontSize: 14, marginTop: -5 },
  buttonRow: { flexDirection: "row", gap: 15 },
  button: { paddingVertical: 15, paddingHorizontal: 35, borderRadius: 30, minWidth: 130, alignItems: "center" },
  buttonText: { fontWeight: "bold", fontSize: 18 },
  resetBtn: { borderWidth: 2, borderColor: "#444" },
  resetText: { color: "#aaa", fontWeight: "bold" },
  sessionBox: { marginTop: 60, alignItems: "center" },
  sessionTitle: { color: "#666", fontSize: 12, letterSpacing: 1 },
  sessionCount: { color: "#ffd33d", fontSize: 32, fontWeight: "bold", marginTop: 5 },
  footer: { position: "absolute", bottom: 30, color: "#444", fontSize: 10 },
});
