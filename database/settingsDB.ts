import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("quitedesk.db");

export type Settings = {
  id: number;
  timerStyle: "row" | "column";
  timerFormat: "normal" | "extended";
  vibrations: number; // 1 or 0
};

export const initSettingsDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY NOT NULL,
      timerStyle TEXT NOT NULL,
      timerFormat TEXT NOT NULL,
      vibrations INTEGER NOT NULL
    );
  `);

  db.runSync(
    `INSERT OR IGNORE INTO settings (id, timerStyle, timerFormat, vibrations)
     VALUES (1, 'row', 'normal', 1)`
  );
};
export const getSettings = () => {
  return db.getFirstSync<Settings>(`SELECT * FROM settings WHERE id = 1`);
};

export const updateTimerStyle = (style: "row" | "column") => {
  db.runSync(`UPDATE settings SET timerStyle = ? WHERE id = 1`, [style]);
};

export const updateTimerFormat = (format: "normal" | "extended") => {
  db.runSync(`UPDATE settings SET timerFormat = ? WHERE id = 1`, [format]);
};

export const updateVibrations = (enabled: boolean) => {
  db.runSync(`UPDATE settings SET vibrations = ? WHERE id = 1`, [
    enabled ? 1 : 0,
  ]);
};
