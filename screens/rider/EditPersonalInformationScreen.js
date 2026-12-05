import React,{useState} from 'react';
import {Alert} from 'react-native';
import {AccountPage,useAccount,useFormExit,Card,Input,Options,Muted} from '../../components/RiderAccountUI';
export default function EditPersonalInformationScreen({navigation}) {
  const {profile,update}=useAccount();
  const [name,setName]=useState(profile.name||'');
  const [gender,setGender]=useState(profile.gender||'');
  const finish=useFormExit(navigation,name!==(profile.name||'')||gender!==(profile.gender||''));
  function save(){if(name.trim().length<2){Alert.alert('Enter your full name');return;}update({name:name.trim(),gender});finish();}
  return <AccountPage navigation={navigation} title="Edit personal information" subtitle="Update your personal account details." cancel action="Save Changes" onAction={save}>
    <Card><Input label="Full Legal Name" value={name} onChangeText={setName} autoCapitalize="words" maxLength={100}/><Muted>Gender</Muted><Options values={['Male','Female','Prefer not to say']} value={gender} onChange={setGender}/></Card><Muted>Leaving this screen without saving will ask for confirmation.</Muted>
  </AccountPage>;
}
