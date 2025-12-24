import { useEffect, useRef } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { QuietDeskTheme } from "@/constants/theme";

type ConfirmDialogProps = {
  visible: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  visible,
  title = "Confirm",
  message,
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 7,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.95,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [opacity, scale, visible]);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.card,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [
                styles.cancelBtn,
                { opacity: pressed ? 0.6 : 1 },
              ]}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>{cancelText}</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.confirmBtn,
                { opacity: pressed ? 0.6 : 1 },
              ]}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>{confirmText}</Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },

  card: {
    width: "85%",
    backgroundColor: QuietDeskTheme.colors.iconBox,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: QuietDeskTheme.colors.iconBoxBorder,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: QuietDeskTheme.colors.textPrimary,
    marginBottom: 8,
  },

  message: {
    fontSize: 14,
    color: QuietDeskTheme.colors.textSecondary,
    marginBottom: 20,
    lineHeight: 20,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
  },

  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },

  confirmBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },

  cancelText: {
    fontSize: 14,
    color: QuietDeskTheme.colors.textSecondary,
    fontWeight: "600",
  },

  confirmText: {
    fontSize: 14,
    color: QuietDeskTheme.colors.orange,
    fontWeight: "700",
  },
});
