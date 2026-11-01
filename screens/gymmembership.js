import React, {useState} from 'react';
import {Button, StyleSheet, Text, View} from 'react-native';
import {RadioButton} from 'react-native-paper';

export default function GymMembership() {
    const [plan, setPlan] = useState('basic');
    const [duration, setDuration] = useState('1');
    const[total,settotal] = useState();

    function calculate (){
        let price = 0;

       if (plan === 'basic') price = 2000;
    if (plan === 'standard') price = 3500;
    if (plan === 'vip') price = 5000;

let totalPrice =(price*Number(duration));
 if (duration === '6' || duration === '12') {
      totalPrice = totalPrice * 0.9; // 10% off
    }

    settotal(totalPrice);

    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gym Membership</Text>

      <View>
        <View style={styles.row}>
          <RadioButton
            status={plan === 'basic' ? 'checked' : 'unchecked'}
            onPress={() => setPlan('basic')}
          />
          <Text>Basic (Rs.2000/Month)</Text>
        </View>

        <View style={styles.row}>
          <RadioButton
            status={plan === 'standard' ? 'checked' : 'unchecked'}
            onPress={() => setPlan('standard')}
          />
          <Text>Standard (Rs.3500/Month)</Text>
        </View>

        <View style={styles.row}>
          <RadioButton
            status={plan === 'vip' ? 'checked' : 'unchecked'}
            onPress={() => setPlan('vip')}
          />
          <Text>VIP (Rs.5000/Month)</Text>
        </View>
      </View>

      <View>
        <Text style={styles.title}>Select durantion</Text>
      </View>
      <View style={styles.row}>
        <RadioButton
        status={duration==='1'?'checked':'unchecked'}
        onPress={()=>setDuration('1')}
        />
        <Text>1 Month(No Discount)</Text>

      </View>


         <View style={styles.row}>
        <RadioButton
        status={duration==='3'?'checked':'unchecked'}
        onPress={()=>setDuration('3')}
        />
        <Text>3 Month(No Discount)</Text>

      </View>

         <View style={styles.row}>
        <RadioButton
        status={duration==='6'?'checked':'unchecked'}
        onPress={()=>setDuration('6')}
        />
        <Text>6 Month(10% Discount)</Text>

      </View>


   <View style={styles.row}>
        <RadioButton
        status={duration==='12'?'checked':'unchecked'}
        onPress={()=>setDuration('12')}
        />
        <Text>12 Month(10% Discount)</Text>

      </View>



<Button
title='Calculate Total'
onPress={calculate}
/>



      <Text>Plan: {plan}</Text>
      <Text>Duration: {duration}</Text>
       <Text>Total: {total}</Text>
    </View>
    

  );
}

const styles = StyleSheet.create({
  container: {padding: 20},
  title: {fontSize: 18, fontWeight: 'bold'},
  row: {flexDirection: 'row', alignItems: 'center'},
  fo: {fontSize: 20},
});