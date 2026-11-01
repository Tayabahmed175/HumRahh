
import React, { useState, useEffect } from 'react';

import {
  View,
  TextInput,
  Button
} from 'react-native';

import {
  useNavigation,
  useRoute
} from '@react-navigation/native';

import db from '../database';

export default function EditTask() {

  const navigation = useNavigation();
  const route = useRoute();

  const id = route.params.id;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('');

  useEffect(() => {

    db.transaction(tx => {

      tx.executeSql(
        'SELECT * FROM tasks WHERE id = ?',
        [id],
        (tx, result) => {

          setTitle(result.rows.item(0).title);
          setDescription(result.rows.item(0).description);
          setPriority(result.rows.item(0).priority);

        }
      );

    });

  }, []);

  function updateTask() {

    db.transaction(tx => {

      tx.executeSql(
        'UPDATE tasks SET title = ?, description = ?, priority = ? WHERE id = ?',
        [title, description, priority, id],
        () => navigation.popTo('Home')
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

      <Button
        title="Update Task"
        onPress={updateTask}
      />

    </View>
  );
}
