import React,{useState} from 'react';
import {Alert} from 'react-native';
import {AccountPage,useAccount,useFormExit,Card,Input,Options,PrimaryToggle,Note,Muted,validPhone,normalizePhone} from '../../components/RiderAccountUI';
export default function AddEmergencyContactScreen({navigation}) {
  const {contacts,update}=useAccount();const [name,setName]=useState('');const [phone,setPhone]=useState('');const [relationship,setRelationship]=useState('');const [primary,setPrimary]=useState(!contacts.length);
  const finish=useFormExit(navigation,!!(name||phone||relationship)||primary!==!contacts.length);
  function save(){const normalized=normalizePhone(phone);if(!name.trim()||!validPhone(normalized)||!relationship){Alert.alert('Check contact details','Enter a name, international phone number (e.g. +92 followed by 10 digits), and relationship.');return;}if(contacts.some(c=>c.phone===normalized)){Alert.alert('Contact already exists');return;}const makePrimary=primary||!contacts.length;update({emergencyContacts:[...contacts.map(c=>({...c,primary:makePrimary?false:c.primary})),{id:`contact-${Date.now()}`,name:name.trim(),phone:normalized,relationship,primary:makePrimary}]});finish();}
  return <AccountPage navigation={navigation} title="Add emergency contact" subtitle="Required contact details for your safety." cancel action="Save Contact" onAction={save}>
    <Card><Input label="Contact name" placeholder="Full name" value={name} onChangeText={setName} maxLength={100}/><Input label="Phone number" placeholder="+92 3XX XXXXXXX" value={phone} onChangeText={setPhone} keyboardType="phone-pad" maxLength={24}/><Muted>Relationship</Muted><Options values={['Family','Friend','Partner','Other']} value={relationship} onChange={setRelationship}/></Card>
    <PrimaryToggle selected={primary} onPress={()=>contacts.length?setPrimary(v=>!v):Alert.alert('Primary contact','Your first contact must be primary.')}/><Note title="Safety validation">At least one valid active contact must remain on the account.</Note>
  </AccountPage>;
}
