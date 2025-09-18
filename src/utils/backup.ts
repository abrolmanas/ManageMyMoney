import RNFS from 'react-native-fs';
import { getExpenses, deleteAllExpenses, addExpense } from '../db/database';

const backupFilePath = `${RNFS.DocumentDirectoryPath}/expenses_backup.json`;

export const backupExpenses = async (): Promise<string> => {
  const expenses = await getExpenses();
  const json = JSON.stringify(expenses, null, 2);
  await RNFS.writeFile(backupFilePath, json, 'utf8');
  return backupFilePath;
};

export const restoreExpenses = async (): Promise<void> => {
  const exists = await RNFS.exists(backupFilePath);
  if (!exists) throw new Error('Backup file not found');

  const json = await RNFS.readFile(backupFilePath, 'utf8');
  const expenses = JSON.parse(json);

  await deleteAllExpenses();

  for (const expense of expenses) {
    // eslint-disable-next-line no-await-in-loop
    await addExpense(expense);
  }
};