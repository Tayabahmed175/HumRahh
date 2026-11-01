import React, { useState } from 'react';
import {Button, StyleSheet, Text, TextInput, View} from 'react-native';
import { Picker } from '@react-native-picker/picker';


export default function DropDown(){
const[i,si] =useState('A');
const[q,sq] =useState();
const[b,sb] = useState();

function calc(){
if(i=='A'){
    sb(q*50)
}
if(i=='B'){
    sb(q*100)
}
if(i=='C'){
    sb(q*150)
}
}
return(
<View style={styles.container}>
    <Text>Select item</Text>
    <Picker
    selectedValue={i}
    onValueChange={(v)=>si(v)}
    >
        <Picker.Item label='Apple (50)' value='A' />
         <Picker.Item label='Mango (100)' value='B' />
         <Picker.Item label='Grapes (150)' value='C' />

    </Picker>

    <TextInput
    onChangeText={sq}
    placeholder='Enter Quantity'
    
    />
<Button
title='Bill'
onPress={calc}/>

<Text>Bill:{b}</Text>
</View>

)
}


const styles = StyleSheet.create({
  container: {padding: 20},
})