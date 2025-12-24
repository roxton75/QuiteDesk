import { QuietDeskTheme } from "@/constants/theme";
import { Platform, StatusBar, StyleSheet } from "react-native";

export const taskStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: QuietDeskTheme.colors.background,
    paddingBottom: 32,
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
    marginBottom: 16,
  },

  createCard: {
    height: 180,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: QuietDeskTheme.colors.iconBox,
    backgroundColor: QuietDeskTheme.colors.card,
    marginBottom: 14,
  },

  createCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  createText: {
    fontSize: 16,
    fontWeight: "500",
    color: QuietDeskTheme.colors.textSecondary,
    marginTop: 6,
  },

  dropdownCard: {
    overflow: "hidden",
    backgroundColor: QuietDeskTheme.colors.card,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: QuietDeskTheme.colors.iconBox,
    padding: 16,
    marginBottom: 0,
    elevation: 3,
  },

  input: {
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: QuietDeskTheme.colors.textPrimary,
    marginBottom: 8,
  },

  textarea: {
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderRadius: 8,
    padding: 12,
    minHeight: 70,
    fontSize: 14,
    color: QuietDeskTheme.colors.textPrimary,
  },

  inlineActions: {
    marginTop: 14,
    flexDirection: "row",
    marginHorizontal: 12,
    justifyContent: "space-between",
  },

  cancelText: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 14,
  },

  saveText: {
    color: QuietDeskTheme.colors.purple,
    fontSize: 15,
    fontWeight: "600",
  },

  emptyState: {
    alignItems: "center",
    marginTop: 40,
  },

  emptyTitle: {
    marginTop: 10,
    fontSize: 18,
    color: QuietDeskTheme.colors.textPrimary,
    fontWeight: "600",
  },

  emptySub: {
    marginTop: 4,
    fontSize: 14,
    color: QuietDeskTheme.colors.textSecondary,
  },

  list: {
    paddingBottom: 30,
  },

  taskCard: {
    flexDirection: "row",
    backgroundColor: QuietDeskTheme.colors.card,
    borderRadius: 16,
    paddingRight: 12,
    paddingBottom: 12,
    paddingTop: 12,
    paddingLeft: 5,
    borderColor: QuietDeskTheme.colors.iconBox,
    borderWidth: 1.5,
    marginBottom: 8,
  },

  taskText: {
    flex: 1,
    borderRadius: 12,
    padding: 10,
    marginRight: 10,
  },

  taskTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: QuietDeskTheme.colors.purple,
  },

  taskDesc: {
    fontSize: 13,
    color: QuietDeskTheme.colors.textSecondary,
    marginTop: 3,
  },

  placeholderDesc: {
    color: QuietDeskTheme.colors.textSecondary,
    opacity: 0.6,
    fontWeight: 500,
    fontSize: 12,
    fontStyle: "italic",
  },

  actions: {
    justifyContent: "space-around",
    //alignItems: "flex",
    gap: 8,
  },

  iconBtn: {
    flexDirection: "row",
    alignItems: "center",
    height: 44,
    minWidth: 120,
    gap: 2,
    paddingLeft: 8,
    padding: 2,
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderRadius: 8,
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
    borderWidth: 0.8,
    elevation: 8,
  },

  assignText: {
    color: QuietDeskTheme.colors.neongreen,
    fontSize: 16,
    fontWeight: "600",
  },
  assignedBtn: {
    backgroundColor: QuietDeskTheme.colors.neongreen,
    width: 120,
  },

  assignedText: {
    color: QuietDeskTheme.colors.background,
  },

  editText: {
    color: QuietDeskTheme.colors.softBlue,
    fontSize: 16,
    fontWeight: "600",
  },

  deleteText: {
    color: QuietDeskTheme.colors.orange,
    fontSize: 16,
    fontWeight: "600",
  },
});
