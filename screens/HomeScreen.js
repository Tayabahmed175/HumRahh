
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  Button
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import db from '../database';

export default function HomeScreen() {

  const navigation = useNavigation();

  const [tasks, setTasks] = useState([]);

  function showTasks() {

    db.transaction(tx => {

      tx.executeSql(
        'SELECT * FROM tasks',
        [],
        (tx, result) => {

          let data = [];

          for (let i = 0; i < result.rows.length; i++) {
            data.push(result.rows.item(i));
          }

          setTasks(data);

        }
      );

    });

  }

  useEffect(() => {

    showTasks();

    const unsubscribe = navigation.addListener('focus', showTasks);

    return unsubscribe;

  }, []);

  return (
    <View style={{ padding: 20 }}>

      <Text style={{ fontSize: 25 }}>My To Do List</Text>

      <Button
        title="Add Task"
        onPress={() => navigation.navigate('AddTask')}
      />

      {tasks.map(task => (

        <View key={task.id} style={{ marginTop: 15 }}>

          <Text>Title: {task.title}</Text>

          <Text>
            Status: {task.isCompleted ? 'Completed' : 'Pending'}
          </Text>

          <Button
            title="View Task"
            onPress={() => navigation.navigate('TaskDetails', {
              id: task.id
            })}
          />

        </View>

      ))}

    </View>
  );
}
