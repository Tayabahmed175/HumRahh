import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View,Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
export default function ContactManager() {
  const [n, sn] = useState();
  const [num, snum] = useState();
  const [c, sc] = useState('F');
  const [e, se] = useState();
  const[contact,setcontact] = useState([]);

function Delete(id){
  
    setcontact(contact.filter((x)=>x.id!=id))
}

  function Add(){
    var newcontact = {n:n,num:num,c:c,e:e}
    setcontact([...contact,newcontact])
  }
  return (
    <View style={styles.container}>
      <Text>Contact Manager</Text>
      <TextInput placeholder="Entername" onChangeText={sn} />
      <TextInput placeholder="Enter number" onChangeText={snum} />

      <Picker selectedValue={c} onValueChange={v => sc(v)}>
        <Picker.Item label="Family" value="F" />
        <Picker.Item label="Friend" value="FR" />
        <Picker.Item label="WorK" value="W" />
        <Picker.Item label="other" value="O" />
      </Picker>
      <TextInput placeholder="Enter email" onChangeText={se} />

      <Button title='Add Contact' onPress={Add}/>

          <FlatList data={contact}
         keyExtractor={(item)=>item.id}
      renderItem={({item})=>(
        <View>
            <Text>Name:{item.n}</Text>
              <Text>Number:{item.num}</Text>
                <Text>Category:{item.c}</Text>
                  <Text>Email:{item.e}</Text>
                   <Button title='Delete' onPress={()=>Delete(item.id)}/>
        </View>
      )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
});
