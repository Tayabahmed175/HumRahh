
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  Button
} from 'react-native';

import {
  useNavigation,
  useRoute
} from '@react-navigation/native';

import db from '../database';

export default function TaskDetails() {

  const navigation = useNavigation();
  const route = useRoute();

  const id = route.params.id;

  const [task, setTask] = useState({});

  function showDetails() {

    db.transaction(tx => {

      tx.executeSql(
        'SELECT * FROM tasks WHERE id = ?',
        [id],
        (tx, result) => {
          setTask(result.rows.item(0));
        }
      );

    });

  }

  useEffect(() => {
    showDetails();
  }, []);

  function completeTask() {

    db.transaction(tx => {

      tx.executeSql(
        'UPDATE tasks SET isCompleted = 1 WHERE id = ?',
        [id],
        () => navigation.goBack()
      );

    });

  }

  function deleteTask() {

    db.transaction(tx => {

      tx.executeSql(
        'DELETE FROM tasks WHERE id = ?',
        [id],
        () => navigation.goBack()
      );

    });

  }

  return (
    <View style={{ padding: 20 }}>

      <Text>Title: {task.title}</Text>

      <Text>Description: {task.description}</Text>

      <Text>Priority: {task.priority}</Text>

      <Text>
        Status: {task.isCompleted ? 'Completed' : 'Pending'}
      </Text>

      <Button
        title="Edit Task"
        onPress={() => navigation.navigate('EditTask', { id: id })}
      />

      <Button
        title="Complete Task"
        onPress={completeTask}
      />

      <Button
        title="Delete Task"
        onPress={deleteTask}
      />

    </View>
  );
}
