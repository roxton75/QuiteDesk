import React, { createContext, useContext, useState } from "react";

type AssignedTask = {
  id: number;
  title: string;
};

type TaskContextType = {
  assignedTask: AssignedTask | null;
  assignTask: (task: AssignedTask) => void;
  clearTask: () => void;
};

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [assignedTask, setAssignedTask] = useState<AssignedTask | null>(null);

  const assignTask = (task: AssignedTask) => {
    setAssignedTask((prev) => {
      // 👇 tap same task again → unassign
      if (prev?.id === task.id) {
        return null;
      }
      return task;
    });
  };


  const clearTask = () => {
    setAssignedTask(null);
  };

  return (
    <TaskContext.Provider value={{ assignedTask, assignTask, clearTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTask() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTask must be used inside TaskProvider");
  return ctx;
}
