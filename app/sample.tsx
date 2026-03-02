import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useState } from "react"; // 1. Added useCallback
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, Vibration, View } from "react-native";

export default function Index() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  // 2. Wrap the function in useCallback so it's stable
  const handleTimerEnd = useCallback(() => {
    setIsActive(false);
    Vibration.vibrate([500, 500, 500]);

    if (!isBreak) {
      alert("Work done! Time for a 5-minute break.");
      setSecondsLeft(5 * 60);
      setIsBreak(true);
    } else {
      alert("Break over! Back to work.");
      setSecondsLeft(25 * 60);
      setIsBreak(false);
    }
  }, [isBreak]); // It depends on isBreak state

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
  }, [isActive, secondsLeft, handleTimerEnd]); // 3. Added handleTimerEnd here

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setSecondsLeft(25 * 60);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.statusText}>{isBreak ? "☕ BREAK TIME" : "🛡️ FOCUS MODE"}</Text>

      <View style={[styles.timerCircle, { borderColor: isBreak ? "#4CAF50" : "#ffd33d" }]}>
        <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: isActive ? "#ff4444" : "#4CAF50" }]}
          onPress={toggleTimer}
        >
          <Text style={styles.buttonText}>{isActive ? "PAUSE" : "START"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.resetBtn]} onPress={resetTimer}>
          <Text style={styles.resetText}>RESET</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Pomodoro by Tonton</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  statusText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 40,
    letterSpacing: 2,
  },
  timerCircle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 60,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  timerText: {
    fontSize: 70,
    fontWeight: "bold",
    color: "#fff",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 20,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    minWidth: 140,
    alignItems: "center",
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  resetBtn: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#666",
  },
  resetText: {
    color: "#aaa",
    fontWeight: "bold",
    fontSize: 18,
  },
  footer: {
    position: "absolute",
    bottom: 40,
    color: "#555",
    fontSize: 12,
  },
});
