import { QuietDeskTheme } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

const TAB_COLORS: Record<string, string> = {
  index: QuietDeskTheme.colors.orange,
  stats: QuietDeskTheme.colors.neongreen,
  tasks: QuietDeskTheme.colors.accentPink,
  settings: QuietDeskTheme.colors.softBlue,
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: QuietDeskTheme.colors.background,
          borderTopColor: QuietDeskTheme.colors.background,
          position: "absolute",
          height: 65, // adjust height to balance new spacing
          paddingBottom: 20, // inner padding
          paddingTop: 5,
          elevation: 8,
        },

        tabBarActiveTintColor:
          TAB_COLORS[route.name] ?? QuietDeskTheme.colors.textPrimary,

        tabBarInactiveTintColor: QuietDeskTheme.colors.textSecondary,

        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "ellipse-outline";
          if (route.name === "index") iconName = "home-outline";
          else if (route.name === "tasks") iconName = "checkbox-outline";
          else if (route.name === "settings") iconName = "settings-outline";
          return <Ionicons name={iconName} size={28} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "" }} />
      <Tabs.Screen name="tasks" options={{ title: "" }} />
      <Tabs.Screen name="settings" options={{ title: "" }} />
    </Tabs>
  );
}
