// app/database/tasksDB.ts
import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("quitedesk.db");


export type Task = {
  id: number;
  title: string;
  description: string | null;
  isAssigned: number;
  createdAt: number;
  updatedAt: number;
};


export const initTaskDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      isAssigned INTEGER DEFAULT 0,
      createdAt INTEGER,
      updatedAt INTEGER
    );
  `);
};


export const addTask = (title: string, description: string) => {
  const time = Date.now();

  db.runSync(
    `INSERT INTO tasks (title, description, isAssigned, createdAt, updatedAt)
     VALUES (?, ?, 0, ?, ?)`,
    [title, description, time, time]
  );
};


export const getAllTasks = (): Task[] => {
  const result = db.getAllSync<Task>(
    `SELECT * FROM tasks ORDER BY createdAt DESC`
  );
  return result;
};


export const assignTask = (id: number) => {
  db.runSync(
    `UPDATE tasks
     SET isAssigned = 1, updatedAt = ?
     WHERE id = ?`,
    [Date.now(), id]
  );
};

export const updateTask = (id: number, title: string, description: string) => {
  db.runSync(
    `UPDATE tasks
     SET title = ?, description = ?, updatedAt = ?
     WHERE id = ?`,
    [title, description, Date.now(), id]
  );
};


export const deleteTask = (id: number) => {
  db.runSync(`DELETE FROM tasks WHERE id = ?`, [id]);
};


export const clearAllTasks = () => {
  db.runSync(`DELETE FROM tasks`);
};
