declare module 'react-native-sqlite-storage' {
  
  type Callback = () => void;
  type ErrorCallback = (error: any) => void;

  interface SQLiteDatabase {
    executeSql(
      sqlStatement: string,
      params?: any[],
      success?: (transaction: any, resultSet: any) => void,
      error?: (transaction: any, error: any) => void
    ): Promise<[any]>;
  }

  interface SQLiteStatic {
    DEBUG(flag: boolean): void;
    enablePromise(enabled: boolean): void;
    openDatabase(
      name: string,
      version?: string,
      displayName?: string,
      size?: number
    ): Promise<SQLiteDatabase>;
  }

  const SQLite: SQLiteStatic;
  export default SQLite;
}