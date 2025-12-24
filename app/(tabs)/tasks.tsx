/* eslint-disable no-unused-expressions */
import BounceButton from "@/components/BounceButton";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useTask } from "@/components/TaskContext";
import { QuietDeskTheme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useEffect, useRef, useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

import {
  Animated,
  FlatList,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  Vibration,
  View,
} from "react-native";

import {
  addTask,
  deleteTask,
  getAllTasks,
  initTaskDB,
  Task,
  updateTask,
} from "@/database/tasksDB";

import { getSettings, initSettingsDB } from "@/database/settingsDB";

export default function TasksScreen() {
  const listRef = useRef<FlatList<Task>>(null);

  // animations
  const dropdownAnim = useRef(new Animated.Value(-20)).current;
  const dropdownOpacity = useRef(new Animated.Value(0)).current;

  const emptyAnim = useRef(new Animated.Value(0)).current;

  const [confirmVisible, setConfirmVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { assignedTask, assignTask } = useTask();

  useFocusEffect(
    useCallback(() => {
      const s = getSettings();
      if (!s) return;

      setVibrationsEnabled(Boolean(s.vibrations));
    }, [])
  );

  const [vibrationsEnabled, setVibrationsEnabled] = useState(true);

  // UI interactions → respects settings
  const vibrateUI = () => {
    if (!vibrationsEnabled) return;

    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(10);
    }
  };

  // Critical events → ALWAYS vibrate
  const vibrateCritical = () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Vibration.vibrate(400);
    }
  };

  useEffect(() => {
    initTaskDB();
    initSettingsDB();
    refreshTasks();
  }, []);

  useEffect(() => {
    if (tasks.length === 0) {
      Animated.spring(emptyAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 6,
      }).start();
    } else {
      emptyAnim.setValue(0);
    }
  }, [emptyAnim, tasks]);

  const refreshTasks = () => {
    setTasks(getAllTasks());
  };

  const openDropdown = () => {
    Animated.parallel([
      Animated.spring(dropdownAnim, {
        toValue: 0,
        useNativeDriver: true,
        friction: 7,
        tension: 90,
      }),
      Animated.timing(dropdownOpacity, {
        toValue: 2,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeDropdown = () => {
    Animated.parallel([
      Animated.timing(dropdownAnim, {
        toValue: -20,
        duration: 140,
        useNativeDriver: true,
      }),
      Animated.timing(dropdownOpacity, {
        toValue: 0,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start(() => resetForm());
  };

  const toggleCreate = () => {
    // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    vibrateUI();
    expanded ? closeDropdown() : (setExpanded(true), openDropdown());
  };

  const startEdit = (task: Task) => {
    // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    vibrateUI();

    listRef.current?.scrollToOffset({ offset: 0, animated: true });

    setExpanded(true);
    openDropdown();
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description ?? "");
  };

  const resetForm = () => {
    setExpanded(false);
    setEditingId(null);
    setTitle("");
    setDescription("");
  };

  const saveTask = () => {
    if (!title.trim()) return;
    vibrateUI();

    // Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    editingId
      ? updateTask(editingId, title, description)
      : addTask(title, description);

    refreshTasks();
    closeDropdown();
  };

  return (
    <>
      <StatusBar
        backgroundColor={QuietDeskTheme.colors.background}
        barStyle="default"
      />

      <View style={styles.container}>
        <Text style={styles.header}>Tasks</Text>

        {/* CREATE CARD */}

        <View style={styles.createCard}>
          <Pressable
            style={({ pressed }) => [
              styles.createCenter,
              { opacity: pressed ? 0.6 : 1 },
            ]}
            onPress={toggleCreate}
          >
            <Ionicons
              name="add-circle-outline"
              size={42}
              color={QuietDeskTheme.colors.textSecondary}
            />
            <Text style={styles.createText}>Create Task</Text>
          </Pressable>
        </View>

        {/* DROPDOWN */}
        {expanded && (
          <Animated.View
            style={[
              styles.dropdownCard,
              {
                //height: dropdownHeight,
                opacity: dropdownOpacity,
                marginBottom: expanded ? 24 : 0,
                transform: [{ translateY: dropdownAnim }],
              },
            ]}
          >
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Task title"
              placeholderTextColor={QuietDeskTheme.colors.textSecondary}
              style={styles.input}
            />

            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Description (optional)"
              placeholderTextColor={QuietDeskTheme.colors.textSecondary}
              style={styles.textarea}
              multiline
            />

            <View style={styles.inlineActions}>
              <Pressable onPress={closeDropdown}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable onPress={saveTask}>
                <Text style={styles.saveText}>
                  {editingId ? "Update" : "Save"}
                </Text>
              </Pressable>
            </View>
          </Animated.View>
        )}

        {/* EMPTY STATE */}
        {tasks.length === 0 && (
          <Animated.View
            style={[
              styles.emptyState,
              {
                opacity: emptyAnim,
                transform: [{ scale: emptyAnim }],
              },
            ]}
          >
            <Ionicons
              name="checkmark-done-outline"
              size={38}
              color={QuietDeskTheme.colors.textSecondary}
            />
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptySub}>Add a calm task to get started</Text>
          </Animated.View>
        )}

        {/* TASK LIST */}
        <FlatList
          ref={listRef}
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.taskCard}>
              <View style={styles.taskText}>
                <Text style={styles.taskTitle}>{item.title}</Text>
                <Text
                  style={[
                    styles.taskDesc,
                    !item.description?.trim() && styles.placeholderDesc,
                  ]}
                >
                  {item.description?.trim() || "No description"}
                </Text>
              </View>

              <View style={styles.actions}>
                <BounceButton
                  style={[
                    styles.iconBtn,
                    assignedTask?.id === item.id && styles.assignedBtn,
                  ]}
                  onPress={() => {
                    // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    vibrateCritical();

                    assignTask({ id: item.id, title: item.title });
                  }}
                >
                  <Ionicons
                    name={
                      assignedTask?.id === item.id
                        ? "checkmark-circle"
                        : "checkmark-circle-outline"
                    }
                    size={24}
                    color={
                      assignedTask?.id === item.id
                        ? QuietDeskTheme.colors.background
                        : QuietDeskTheme.colors.neongreen
                    }
                  />
                  <Text
                    style={[
                      styles.assignText,
                      assignedTask?.id === item.id && styles.assignedText,
                    ]}
                  >
                    {assignedTask?.id === item.id ? "Assigned" : "Assign"}
                  </Text>
                </BounceButton>

                <BounceButton
                  style={styles.iconBtn}
                  onPress={() => startEdit(item)}
                >
                  <Ionicons
                    name="create-outline"
                    size={25}
                    color={QuietDeskTheme.colors.softBlue}
                  />
                  <Text style={styles.editText}>Edit</Text>
                </BounceButton>

                <BounceButton
                  style={styles.iconBtn}
                  onPress={() => {
                    // Haptics.notificationAsync(
                    //   Haptics.NotificationFeedbackType.Warning
                    // );
                    vibrateUI();
                  

                    if (expanded && editingId === item.id) {
                      closeDropdown(); // smooth animated close
                    }

                    setTaskToDelete(item.id);
                    setConfirmVisible(true);
                    refreshTasks();
                  }}
                >
                  <Ionicons
                    name="trash-outline"
                    size={23}
                    color={QuietDeskTheme.colors.orange}
                  />
                  <Text style={styles.deleteText}>Delete</Text>
                </BounceButton>
              </View>
            </View>
          )}
        />
        <ConfirmDialog
          visible={confirmVisible}
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
          onCancel={() => {
            setConfirmVisible(false);
            setTaskToDelete(null);
          }}
          onConfirm={() => {
            if (taskToDelete !== null) {
              // 👇 If deleted task was assigned, clear it
              if (assignedTask?.id === taskToDelete) {
                assignTask({ id: -1, title: "No task assigned" }); // triggers unassign
              }

              deleteTask(taskToDelete);
              refreshTasks();
            }

            setConfirmVisible(false);
            setTaskToDelete(null);
          }}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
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
