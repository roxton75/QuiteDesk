// app/(tabs)/settings.tsx
import { QuietDeskTheme } from "@/constants/theme";
import {
  getSettings,
  initSettingsDB,
  updateTimerFormat,
  updateTimerStyle,
  updateVibrations,
} from "@/database/settingsDB";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  Vibration,
  View,
} from "react-native";
export default function SettingsScreen() {
  const [timerStyle, setTimerStyle] = useState<"row" | "column">("row");
  const [timerFormat, setTimerFormat] = useState<"normal" | "extended">(
    "normal"
  );
  const [vibrationsEnabled, setVibrationsEnabled] = useState(true);

  const safeVibrate = () => {
    if (!vibrationsEnabled) return;

    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(1);
    }
  };

  // Load settings on mount
  useEffect(() => {
    initSettingsDB();
    const settings = getSettings();
    if (!settings) return;

    setTimerStyle(settings.timerStyle);
    setTimerFormat(settings.timerFormat);
    setVibrationsEnabled(Boolean(settings.vibrations));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      {/* Timer Style */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text
            style={[
              styles.cardTitle,
              { color: QuietDeskTheme.colors.softBlue },
            ]}
          >
            Timer Style
          </Text>
          <View style={styles.pill}>
            <Text style={styles.pillText}>
              {timerStyle === "row" ? "Row" : "Column"}
            </Text>
          </View>
        </View>

        <View style={styles.row}>
          <Pressable
            style={[
              styles.bigCard,
              timerStyle === "column" && styles.bigCardActive,
            ]}
            onPress={() => {
              setTimerStyle("column");
              updateTimerStyle("column");
              safeVibrate();
            }}
          >
            <Text style={styles.bigText}>00</Text>
            <Text style={styles.bigText}>00</Text>
          </Pressable>

          <Pressable
            style={[
              styles.bigCard,
              timerStyle === "row" && styles.bigCardActive,
            ]}
            onPress={() => {
              setTimerStyle("row");
              updateTimerStyle("row");
              safeVibrate();
            }}
          >
            <Text style={styles.bigText}>00:00</Text>
          </Pressable>
        </View>
      </View>

      {/* Timer Format */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text
            style={[styles.cardTitle, { color: QuietDeskTheme.colors.orange }]}
          >
            Timer Format
          </Text>
          <View style={styles.pill}>
            <Text style={styles.pillText}>
              {timerFormat === "normal" ? "Normal" : "Extended"}
            </Text>
          </View>
        </View>

        <View style={styles.row}>
          <Pressable
            style={[
              styles.bigCard,
              timerFormat === "normal" && styles.bigCardActive,
            ]}
            onPress={() => {
              setTimerFormat("normal");
              updateTimerFormat("normal");
              safeVibrate();
            }}
          >
            <Text style={styles.bigText}>00:00</Text>
          </Pressable>

          <Pressable
            style={[
              styles.bigCard,
              timerFormat === "extended" && styles.bigCardActive,
            ]}
            onPress={() => {
              setTimerFormat("extended");
              updateTimerFormat("extended");
              safeVibrate();
            }}
          >
            <Text style={styles.bigText}>00:00:00</Text>
          </Pressable>
        </View>
      </View>

      {/* Vibrations */}
      <View style={styles.cardRow}>
        <Text
          style={[styles.cardTitle, { color: QuietDeskTheme.colors.neongreen }]}
        >
          Vibrations
        </Text>
        <Switch
          value={vibrationsEnabled}
          onValueChange={(v) => {
            setVibrationsEnabled(v);
            updateVibrations(v);
            safeVibrate();
          }}
        />
      </View>

      {/* App Version */}
      <View style={styles.cardRow}>
        <Text
          style={[
            styles.cardTitle,
            { color: QuietDeskTheme.colors.accentPink },
          ]}
        >
          App Version
        </Text>
        <Text style={styles.version}>v1.075</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: QuietDeskTheme.colors.background,
    paddingHorizontal: 20,
    paddingTop:
      Platform.OS === "ios"
        ? StatusBar.currentHeight
          ? StatusBar.currentHeight + 30
          : 100
        : StatusBar.currentHeight
        ? StatusBar.currentHeight + 25
        : 70,
  },
  header: {
    fontSize: 40,
    fontWeight: "700",
    color: QuietDeskTheme.colors.textPrimary,
    marginBottom: 20,
  },
  card: {
    backgroundColor: QuietDeskTheme.colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
  },
  cardRow: {
    backgroundColor: QuietDeskTheme.colors.card,
    paddingVertical: 16,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  pill: {
    backgroundColor: QuietDeskTheme.colors.background,
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
    borderWidth: 1,
    paddingHorizontal: 28,
    marginVertical: 6,
    paddingVertical: 8,
    borderRadius: 8,
  },
  pillText: {
    color: QuietDeskTheme.colors.textPrimary,
    fontSize: 12,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  bigCard: {
    flex: 1,
    backgroundColor: QuietDeskTheme.colors.card,
    borderRadius: 14,
    borderColor: QuietDeskTheme.colors.iconBox,
    borderWidth: 2,
    paddingVertical: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  bigCardActive: {
    backgroundColor: QuietDeskTheme.colors.background,
    borderWidth: 1,
    borderColor: QuietDeskTheme.colors.iconBox,
  },
  bigText: {
    color: QuietDeskTheme.colors.textPrimary,
    fontSize: 32,
    fontWeight: "700",
  },
  version: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 14,
    paddingVertical: 16,
  },
});
