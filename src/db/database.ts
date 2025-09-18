// @ts-ignore
import SQLite from 'react-native-sqlite-storage';
import { Expense } from '../types';

SQLite.DEBUG(true);
SQLite.enablePromise(true);

const database_name = "expenses.db";
const database_version = "1.0";
const database_displayname = "Expense Database";
const database_size = 200000;

let db: SQLite.SQLiteDatabase;

export const initDB = async () => {
  db = await SQLite.openDatabase(
    database_name,
    database_version,
    database_displayname,
    database_size
  );

  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL
    );`
  );

  return db;
};

export const addExpense = async (expense: Expense) => {
  if (!db) await initDB();

  const { category, amount, date } = expense;

  return db.executeSql(
    'INSERT INTO expenses (category, amount, date) VALUES (?, ?, ?)',
    [category, amount, date]
  );
};

export const getExpenses = async (): Promise<Expense[]> => {
  if (!db) await initDB();

  const [results] = await db.executeSql('SELECT * FROM expenses ORDER BY date DESC');

  let expenses: Expense[] = [];

  for (let i = 0; i < results.rows.length; i++) {
    expenses.push(results.rows.item(i));
  }

  return expenses;
};

export const deleteAllExpenses = async () => {
  if (!db) await initDB();
  await db.executeSql('DELETE FROM expenses');
};
