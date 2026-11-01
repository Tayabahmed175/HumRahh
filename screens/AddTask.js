
import React, { useState } from 'react';

import {
  View,
  TextInput,
  Button
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import db from '../database';

export default function AddTask() {

  const navigation = useNavigation();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('');

  function addTask() {

    db.transaction(tx => {

      tx.executeSql(
        'INSERT INTO tasks (title, description, priority, isCompleted) VALUES (?, ?, ?, ?)',
        [title, description, priority, 0],
        () => {
          navigation.goBack();
        }
      );

    });

  }

  return (
    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        placeholder="Priority"
        value={priority}
        onChangeText={setPriority}
      />

      <Button title="Add Task" onPress={addTask} />

    </View>
  );
}
