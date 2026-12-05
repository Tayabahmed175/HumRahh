import React,{useState} from 'react';
import {Alert} from 'react-native';
import {AccountPage,useAccount,useFormExit,Card,Value,Input,Note,emailValid} from '../../components/RiderAccountUI';
export default function ChangeEmailScreen({navigation}) {
  const {profile}=useAccount();const [email,setEmail]=useState('');useFormExit(navigation,!!email);
  function send(){if(!emailValid(email)||email.trim().toLowerCase()===(profile.email||'').toLowerCase()){Alert.alert('Enter a different valid email address');return;}Alert.alert('Verification unavailable','The email verification backend is not connected. No link was sent and your current email is unchanged.');}
  return <AccountPage navigation={navigation} title="Change Email" subtitle="We will verify a new email before updating your account." cancel action="Send Verification Link" onAction={send}>
    <Card><Value label="Current email" value={profile.email}/><Input label="New email address" placeholder="you@example.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false}/></Card>
    <Note title="Verification required">Your current email remains unchanged until the new email is confirmed. Verification is not connected in this demo.</Note>
  </AccountPage>;
}
