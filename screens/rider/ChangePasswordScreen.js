import React,{useState} from 'react';
import {Alert} from 'react-native';
import {AccountPage,useFormExit,Card,Input,Muted} from '../../components/RiderAccountUI';
export default function ChangePasswordScreen({navigation}) {
  const [current,setCurrent]=useState('');const [next,setNext]=useState('');const [confirm,setConfirm]=useState('');useFormExit(navigation,!!(current||next||confirm));
  function update(){if(!current||next.length<8||next!==confirm||next===current){Alert.alert('Check your password','Enter your current password and a different new password of at least 8 characters. Both new passwords must match.');return;}Alert.alert('Password update unavailable','No authentication backend is connected. Your password has not been changed.');setCurrent('');setNext('');setConfirm('');}
  return <AccountPage navigation={navigation} title="Change password" subtitle="Use a strong unique password to protect your account." cancel action="Update Password" onAction={update}>
    <Card><Input label="Current password" placeholder="Enter current password" value={current} onChangeText={setCurrent} secureTextEntry autoCapitalize="none" autoCorrect={false}/><Input label="New password" placeholder="Enter new password" value={next} onChangeText={setNext} secureTextEntry autoCapitalize="none" autoCorrect={false}/><Input label="Confirm password" placeholder="Re-enter new password" value={confirm} onChangeText={setConfirm} secureTextEntry autoCapitalize="none" autoCorrect={false}/></Card><Muted>Requires current password validation and secure backend processing. Passwords are not stored by this demo.</Muted>
  </AccountPage>;
}
