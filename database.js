import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
  {
    name: 'TodoDB.db',
    location: 'default'
  },
  () => console.log('Database Opened'),
  error => console.log(error)
);

export default db;