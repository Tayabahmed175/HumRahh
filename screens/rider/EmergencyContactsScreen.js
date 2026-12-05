import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {AccountPage,useAccount,Card,Item,Note,Empty,Muted,Txt,C,s} from '../../components/RiderAccountUI';
export default function EmergencyContactsScreen({navigation}) {
  const {contacts}=useAccount();
  return <AccountPage navigation={navigation} title="Emergency Contacts" subtitle="Keep a trusted person available for emergencies." action="Add Emergency Contact" onAction={()=>navigation.navigate('RiderAddEmergencyContact')}>
    {contacts.length? <Card>{contacts.map((c,i)=><TouchableOpacity key={c.id} onPress={()=>navigation.navigate('RiderEditEmergencyContact',{id:c.id})} style={{paddingVertical:8,borderTopWidth:i?1:0,borderColor:C.border}}><Muted>{`${c.primary?'PRIMARY · ':''}${c.name.toUpperCase()}`}</Muted><Txt style={s.bold}>{c.phone}</Txt><Txt style={s.orange}>{c.relationship} · {c.primary?'Primary contact':'Secondary contact'}</Txt></TouchableOpacity>)}</Card>:<Empty icon="account-alert-outline" title="No emergency contacts yet">Add a trusted person to your account.</Empty>}
    {contacts.length>0 && <Item title="Manage saved contacts" subtitle="Edit, remove or set primary" onPress={()=>navigation.navigate('RiderEditEmergencyContact',{id:(contacts.find(c=>c.primary)||contacts[0]).id})}/>}
    <Note title="At least one contact required">Keep at least one emergency contact before removing the last one. Contacts are stored for this session only and are not automatically notified.</Note>
  </AccountPage>;
}
