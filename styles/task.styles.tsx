import { StyleSheet } from "react-native";
import { QuietDeskTheme } from "@/constants/theme";

export const taskStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: QuietDeskTheme.colors.background,
  },

  container: {
    flex: 1,
    backgroundColor: QuietDeskTheme.colors.background,
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  header: {
    fontSize: 40,
    fontWeight: "700",
    color: QuietDeskTheme.colors.textPrimary,
    marginBottom: 16,
  },

  createCard: {
    height: 200,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: QuietDeskTheme.colors.iconBox,
    backgroundColor: QuietDeskTheme.colors.card,
    marginBottom: 20,
  },
  plus: {
    fontSize: 40,
    color: QuietDeskTheme.colors.textSecondary,
    marginBottom: 6,
    textAlign: "center",
  },

  createText: {
    fontSize: 16,
    color: QuietDeskTheme.colors.textPrimary,
    fontWeight: "500",
  },

  input: {
    width: "100%",
    borderRadius: 8,
    backgroundColor: QuietDeskTheme.colors.iconBox,
    color: QuietDeskTheme.colors.textPrimary,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },

  textarea: {
    width: "100%",
    borderRadius: 8,
    backgroundColor: QuietDeskTheme.colors.iconBox,
    color: QuietDeskTheme.colors.textPrimary,
    padding: 12,
    minHeight: 70,
    fontSize: 14,
  },

  inlineActions: {
    marginTop: 14,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cancelText: {
    color: QuietDeskTheme.colors.textSecondary,
    fontSize: 14,
  },

  saveText: {
    color: QuietDeskTheme.colors.neongreen,
    fontSize: 15,
    fontWeight: "600",
  },

  list: {
    paddingBottom: 40,
  },

  taskCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: QuietDeskTheme.colors.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },

  taskText: {
    flex: 1,
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
  },

  taskTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: QuietDeskTheme.colors.accentPink,
  },

  taskDesc: {
    fontSize: 13,
    color: QuietDeskTheme.colors.textSecondary,
    marginTop: 4,
  },

  deleteBtn: {
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  deleteText: {
    color: QuietDeskTheme.colors.orange,
    fontSize: 12,
    fontWeight: "600",
  },

  createCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  dropdown: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  iconBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actions: {
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 10,
  },

  assignText: {
    color: QuietDeskTheme.colors.neongreen,
    fontSize: 12,
    fontWeight: "600",
  },

  editText: {
    color: QuietDeskTheme.colors.softBlue,
    fontSize: 12,
    fontWeight: "600",
  },
});
