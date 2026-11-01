import React, { useState } from 'react';
import {Button, StyleSheet, Text, TextInput, View} from 'react-native';
import { Checkbox, RadioButton } from 'react-native-paper';


export default function (){
const[p,sp] =useState();
const[d,sd] =useState('N');
const[b,sb] = useState();
const[c,sc] = useState(false);


function calc(){
var r = p;
if(d=='N'){
    r = p-(p*0.15)
}
if(d=='M'){
    r = p-(p*0.30)
}
if(c==true){
    r = r-(r*0.10)
}
sb(r)
}
return(
    <View style={styles.container}>
        <TextInput
        onChangeText={sp}
        placeholder='Enter price'
        />
        <View>
            <RadioButton
            status={d =='N'?'checked':'a'}
            onPress={()=>sd('N')}
            />
        </View>

        <Text>Normal(15% discount)</Text>
        <View >
            <RadioButton 
            status={d =='M'?'checked':'a'}
            onPress={()=>sd('M')}
            />
        </View>
  <Text>Member(30% discount)</Text>
  <View>
    <Checkbox
    status={c?'checked':'a'}
    onPress={()=>sc(!c)}
    />
  </View>
  <Text>10% extra off</Text>

  <Button
  title='Bill'
  onPress={calc}
  />

  <Text>Bill:{b}</Text>
    </View>

);
}


const styles = StyleSheet.create({
  container: {padding: 20},
  title: {fontSize: 18, fontWeight: 'bold'},
  row: {flexDirection: 'row', alignItems: 'center'},
  fo: {fontSize: 20},
})