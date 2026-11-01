import React, {useState} from 'react';
import {Button,StyleSheet, Text, View} from 'react-native';
import {RadioButton} from 'react-native-paper';

export default function App() {
  const [movieType, setMovieType] = useState('2D');
  const [Seatclass, setSeatClass] = useState('Standard')
  const [Tickets,setTickets] = useState('1')
  const [total,setTotal] = useState();


  function calculate() {
  let price = 0;

  
    if (Seatclass === 'Standard') price = 400;
    if (Seatclass === 'Premium') price = 600;
    if (Seatclass === 'VIP') price = 800;
    
    if (Seatclass === 'Standard') price = 600;
    if (Seatclass === 'Premium') price = 800;
    if (Seatclass === 'VIP') price = 1000;
  

  setTotal(price * Number(Tickets));
}
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Movie Type</Text>

      <View style={styles.row}>
        <RadioButton
          status={movieType === '2D' ? 'checked' : 'unchecked'}
          onPress={() => setMovieType('2D')}
        />
        <Text>2D</Text>

        <RadioButton
          status={movieType === '3D' ? 'checked' : 'unchecked'}
          onPress={() => setMovieType('3D')}
        />
        <Text>3D</Text>
      </View>

      <View style>
        <Text style={styles.fo}>Selected Seating Class</Text>
        <RadioButton
        status={Seatclass==='Standard'?'checked':'unchecked'}
        onPress={()=>setSeatClass('Standard')}
        
        />
        <Text>Standard(Rs.400)</Text>

          <RadioButton
        status={Seatclass==='Premium'?'checked':'unchecked'}
        onPress={()=>setSeatClass('Premium')}
        
        />
        <Text>Premium(Rs.600)</Text>

        
          <RadioButton
        status={Seatclass==='Vip'?'checked':'unchecked'}
        onPress={()=>setSeatClass('Vip')}
        
        />
        <Text>Vip(Rs.800)</Text>
      </View>

      <View >
        <Text style={styles.fo}>Select number of tickets</Text>
        <View style={styles.row}>
          <RadioButton
            status={Tickets === '1' ? 'checked' : 'unchecked'}
            onPress={() => setTickets('1')}
          />
          <Text>1 Ticket</Text>

          <RadioButton
            status={Tickets === '2' ? 'checked' : 'unchecked'}
            onPress={() => setTickets('2')}
          />
          <Text>2 Tickets</Text>

          <RadioButton
            status={Tickets === '3' ? 'checked' : 'unchecked'}
            onPress={() => setTickets('3')}
          />
          <Text>3 Tickets</Text>
        </View>
       <Button
       title='Calculate Total'
       onPress={calculate}
       />
      </View>

      <Text>Selected: {movieType}</Text>
      <Text>Seat: {Seatclass}</Text>
      <Text>Tickets: {Tickets}</Text>
       <Text>Total Amount: {total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {padding: 20},
  title: {fontSize: 18, fontWeight: 'bold'},
  row: {flexDirection: 'row', alignItems: 'center'},
  fo:{fontSize:20}
});