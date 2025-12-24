import { StyleSheet, Platform, StatusBar } from "react-native";
import { QuietDeskTheme } from "@/constants/theme";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: QuietDeskTheme.colors.background,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop:
      Platform.OS === "ios"
        ? StatusBar.currentHeight
          ? StatusBar.currentHeight + 30
          : 100
        : StatusBar.currentHeight
        ? StatusBar.currentHeight + 25
        : 70,
  },

  heading: {
    color: QuietDeskTheme.colors.textPrimary,
    fontSize: 40,
    fontWeight: "700",
    marginBottom: 25,
    letterSpacing: 0.5,
  },

  timerContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  timerOverlay: {
    position: "absolute",
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    width: 300,
    height: 300,
  },

  timerText: {
    color: QuietDeskTheme.colors.textPrimary,
    fontSize: 56,
    fontWeight: "600",
  },

  onGoing: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
    //zIndex: 999,
  },

  currentTask: {
    color: QuietDeskTheme.colors.purple,
    fontSize: 24,
    marginBottom: 20,
    zIndex: 999,
  },

  toggleRow: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "space-between",
    width: "90%",
    backgroundColor: QuietDeskTheme.colors.card,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderColor: QuietDeskTheme.colors.iconBox,
    borderWidth: 2,
  },

  quoteCard: {
    flexDirection: "row",
    width: "90%",
    backgroundColor: QuietDeskTheme.colors.card,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderColor: QuietDeskTheme.colors.iconBox,
    borderWidth: 2,
  },

  quoteText: {
    color: QuietDeskTheme.colors.textPrimary,
    fontFamily: "Serif",
    fontStyle: "italic",
    fontWeight: "400",
    fontSize: 22,
    textAlign: "center",
    lineHeight: 24,
  },

  toggleLabel1: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 20,
    fontWeight: "500",
  },

  toggleLabel2: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 20,
    fontWeight: "500",
  },

  controlPanel: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#1d1d1d88",
    width: "90%",
    height: 100,
    borderRadius: 20,
    borderColor: QuietDeskTheme.colors.iconBox,
    borderWidth:2,
    alignSelf: "center",
    marginBottom: 10,
    paddingHorizontal: 14,
    position: "relative",
    overflow: "hidden",
  },

  iconBox: {
    width: 75,
    height: 75,
    backgroundColor: "#2e2e2e88",
    borderRadius: 14,
    justifyContent: "space-evenly",
    alignItems: "center",
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
    borderWidth:1,
    zIndex: 1,
  },

  goalIcon: {
    width: 38,
    resizeMode: "contain",
  },

  activeIndicator: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: QuietDeskTheme.colors.softBlue,
    top: 0,
    left: 0,
    zIndex: 1,
  },

  activePink: {
    borderColor: QuietDeskTheme.colors.accentPink,
  },
  activeBlue: {
    borderColor: QuietDeskTheme.colors.softBlue,
  },

  glow: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: QuietDeskTheme.colors.softBlue,
    opacity: 0,
  },

  keypadOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999, // on top of everything
  },
}); 
export default {};
