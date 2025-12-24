/* TimerKeypad.tsx */
import { QuietDeskTheme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  Vibration,
  View,
} from "react-native";

type SoundKey =
  | "appointed"
  | "start"
  | "tap"
  | "timesUp"
  | "reset"
  | "toggle"
  | "pause";

interface TimerKeypadProps {
  onConfirm: (hrs: number, mins: number) => void;
  onClose?: () => void;
  playSound?: (k: SoundKey) => Promise<void>;
  soundOn?: boolean;
}

interface KeyButtonProps {
  val: string;
  onPress: () => void;
  playSound?: (k: SoundKey) => Promise<void>;
  soundOn?: boolean;
}

// small reusable key button with bounce
function KeyButton({ val, onPress, playSound, soundOn }: KeyButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.92,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 90,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const vibrate = () => {
    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(5);
    }
  };

  return (
    <Pressable
      android_ripple={{ color: "#ffffff12", borderless: false }}
      onPress={async () => {
        animatePress();
        vibrate();
        if (soundOn) await playSound?.("tap");
        onPress();
      }}
      style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Text style={styles.keyText}>{val}</Text>
      </Animated.View>
    </Pressable>
  );
}

export default function TimerKeypad({
  onConfirm,
  onClose,
  playSound,
  soundOn,
}: TimerKeypadProps) {
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [mode, setMode] = useState<"hr" | "min">("min");

  // press & hold clear
  const holdTimeoutRef = useRef<number | null>(null);

  const vibrate = () => {
    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(5);
    }
  };

  const handleDigitPress = (digit: string) => {
    if (mode === "hr") {
      if (hours.length >= 2) return;
      const next = hours + digit;
      setHours(next);
      if (next.length === 2) setMode("min");
    } else {
      if (minutes.length >= 2) return;
      setMinutes(minutes + digit);
    }
  };

  const handleBackspace = () => {
    if (mode === "hr") {
      if (hours.length > 0) setHours(hours.slice(0, -1));
    } else {
      if (minutes.length > 0) setMinutes(minutes.slice(0, -1));
    }
  };

  const handleClearPressIn = () => {
    // start hold -> after 600ms clear everything
    holdTimeoutRef.current = setTimeout(() => {
      vibrate();
      setHours("");
      setMinutes("");
    }, 600) as unknown as number;
  };

  const handleClearPressOut = () => {
    if (holdTimeoutRef.current !== null) {
      clearTimeout(holdTimeoutRef.current as any);
      holdTimeoutRef.current = null;
      // normal single backspace
      vibrate();
      handleBackspace();
    }
  };

  const toggleMode = async () => {
    const next = mode === "hr" ? "min" : "hr";
    setMode(next);
    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(5);
    }
    if (soundOn) await playSound?.("toggle");
  };

  const confirm = () => {
    const hrs = parseInt(hours || "0", 10);
    const mins = parseInt(minutes || "0", 10);
    onConfirm(hrs, mins);
    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(5);
    }
    if (soundOn) playSound?.("appointed");
  };

  // key factory for convenience
  const key = (val: string, cb: () => void) => (
    <KeyButton
      key={val}
      val={val}
      onPress={cb}
      playSound={playSound}
      soundOn={soundOn}
    />
  );

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Set Timer</Text>

      <View style={styles.displayBox}>
        <Text style={styles.displayText}>
          {hours.padStart(2, "0")} : {minutes.padStart(2, "0")}
        </Text>
      </View>

      <View style={styles.grid}>
        {/* row 1 */}
        {key("1", () => handleDigitPress("1"))}
        {key("2", () => handleDigitPress("2"))}
        {key("3", () => handleDigitPress("3"))}

        {/* row 2 */}
        {key("4", () => handleDigitPress("4"))}
        {key("5", () => handleDigitPress("5"))}
        {key("6", () => handleDigitPress("6"))}

        {/* row 3 */}
        {key("7", () => handleDigitPress("7"))}
        {key("8", () => handleDigitPress("8"))}
        {key("9", () => handleDigitPress("9"))}

        {/* bottom row: mode toggle | 0 | clear/backspace */}
        <Pressable
          style={[styles.key, styles.toggleKey]}
          onPress={toggleMode}
          onPressIn={() => {
            try {
              Haptics.selectionAsync();
            } catch {
              Vibration.vibrate(5);
            }
          }}
        >
          <Text
            style={[
              styles.keyText,
              mode === "hr"
                ? { color: QuietDeskTheme.colors.accentPink }
                : { color: QuietDeskTheme.colors.purple },
            ]}
          >
            {mode.toUpperCase()}
          </Text>
        </Pressable>

        {key("0", () => handleDigitPress("0"))}

        <Pressable
          style={styles.key}
          onPressIn={handleClearPressIn}
          onPressOut={handleClearPressOut}
          android_ripple={{ color: "#ffffff12", borderless: false }}
        >
          <Ionicons
            name="backspace-outline"
            size={26}
            color={QuietDeskTheme.colors.orange}
          />
        </Pressable>
      </View>

      <Pressable style={styles.confirmBtn} onPress={confirm}>
        <Text style={styles.confirmText}>Set Timer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "80%",
    backgroundColor: QuietDeskTheme.colors.iconBox,
    padding: 18,
    borderRadius: 28,
    alignItems: "center",
  },
  title: {
    color: QuietDeskTheme.colors.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  displayBox: {
    backgroundColor: QuietDeskTheme.colors.keys,
    width: "82.5%",
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
    borderWidth: 1,
    paddingVertical: 12,
    elevation: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  displayText: {
    textAlign: "center",
    color: QuietDeskTheme.colors.softBlue,
    fontSize: 34,
    letterSpacing: 1.5,
    fontWeight: "700",
  },
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 6,
  },
  key: {
    width: 70,
    height: 70,
    margin: 6,
    elevation: 4,
    borderRadius: 14,
    backgroundColor: QuietDeskTheme.colors.keys,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
  },
  keyPressed: {
    backgroundColor: QuietDeskTheme.colors.iconBoxBorder,
  },
  keyText: {
    fontSize: 26,
    fontWeight: "700",
    color: QuietDeskTheme.colors.textPrimary,
  },
  toggleKey: {
    // slightly different look for toggle
    backgroundColor: QuietDeskTheme.colors.keys,
  },
  confirmBtn: {
    marginTop: 14,
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
    borderWidth: 2,
    paddingVertical: 16,
    paddingHorizontal: 40,
    elevation: 4,
    borderRadius: 12,
  },
  confirmText: {
    color: QuietDeskTheme.colors.neongreen,
    fontSize: 16,
    fontWeight: "700",
  },
});
