import React,{useState} from 'react';
import {Alert} from 'react-native';
import {AccountPage,useAccount,useFormExit,Card,Input,Note,Muted} from '../../components/RiderAccountUI';
export default function AddPhoneNumberScreen({navigation}) {
  const {profile}=useAccount();const [phone,setPhone]=useState('');useFormExit(navigation,!!phone);
  function send(){if(!/^3\d{9}$/.test(phone.replace(/\s/g,''))){Alert.alert('Invalid phone number','Enter 10 digits starting with 3, without +92 or the leading 0.');return;}Alert.alert('Verification unavailable','SMS verification is not connected. No code was sent and your account phone is unchanged.');}
  return <AccountPage navigation={navigation} title="Add phone number" subtitle="Add your number for account contact and safety." cancel action="Send Verification Code" onAction={send}>
    <Card><Input label="Country code" value="+92" editable={false}/><Input label="Phone number" value={phone} onChangeText={setPhone} placeholder="3XX XXXXXXX" keyboardType="phone-pad" maxLength={15}/><Muted>Pakistan mobile number · 10 digits after +92.</Muted></Card><Note title="Verification">Phone status remains unverified until the confirmation code is checked. SMS is not connected in this demo.</Note>{!!profile.phone && <Muted>Current number: {profile.phone}</Muted>}
  </AccountPage>;
}
