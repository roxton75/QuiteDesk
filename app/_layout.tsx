/* eslint-disable @typescript-eslint/no-unused-vars */
import { ToastBox } from "@/components/ToastBox";
import { QuietDeskTheme } from "@/constants/theme";
import * as NavigationBar from "expo-navigation-bar";
import { Slot } from "expo-router";
import { TaskProvider } from "@/components/TaskContext";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";
import { initTaskDB } from "@/database/tasksDB";
import { initSettingsDB } from "@/database/settingsDB";

export default function Layout() {
useEffect(() => {
  initTaskDB();
  initSettingsDB(); // 👈 THIS WAS MISSING
}, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TaskProvider>
        <Slot />
        <Toast
          config={{
            centeredToast: (props) => <ToastBox {...props} />,
          }}
        />
      </TaskProvider>
    </GestureHandlerRootView>
  );
}
