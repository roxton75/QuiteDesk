import { QuietDeskTheme } from "@/constants/theme";
import { Platform, StatusBar, StyleSheet } from "react-native";

export const settingStyles = StyleSheet.create({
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
    fontSize: 22,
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
    height: 120,
    borderRadius: 14,
    borderColor: QuietDeskTheme.colors.iconBox,
    borderWidth: 1.5,
    paddingVertical: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  bigCardActive: {
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderWidth: 2,
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
  },
  bigText: {
    color: QuietDeskTheme.colors.textPrimary,
    fontSize: 32,
    fontWeight: "700",
  },
  version: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 14,
    paddingVertical: 12,
  },
});
