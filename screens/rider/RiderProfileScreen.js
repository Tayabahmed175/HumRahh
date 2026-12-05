import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {AccountPage, useAccount, Item, C, s, Txt, Muted, Title, Card} from '../../components/RiderAccountUI';
export default function RiderProfileScreen({navigation}) {
  const {profile}=useAccount();
  const completion=60+(profile.gender?20:0)+(profile.phone?20:0);
  const missing=[!profile.gender?'Gender':null,!profile.phone?'Phone number':null].filter(Boolean);
  const initials=(profile.name||'Rider').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
  return <AccountPage navigation={navigation} title="Profile">
    <Card><View style={s.row}><View style={[s.avatar,{width:60,height:60,borderRadius:30}]}><Title style={s.orange}>{initials}</Title></View><View style={s.flex}><Txt style={s.bold}>{profile.name||'Rider'}</Txt><Muted>{profile.email||'Email not added'}</Muted><Muted>Member since 2026</Muted></View></View><Txt style={s.orange}>● Rider Mode</Txt></Card>
    <Card><Txt style={s.bold}>Profile Completion</Txt><Title style={s.orange}>{completion}% Complete</Title><View style={{height:7,borderRadius:10,backgroundColor:C.border}}><View style={{height:7,borderRadius:10,width:`${completion}%`,backgroundColor:C.orange}}/></View><Muted>{missing.length?`Missing: ${missing.join(' · ')}`:'Profile complete'}</Muted>{missing.length>0 && <TouchableOpacity style={{backgroundColor:'#FCEFE2',padding:12,borderRadius:9}} onPress={()=>navigation.navigate(!profile.gender?'RiderEditPersonalInformation':'RiderAddPhoneNumber')}><Txt style={s.orange}>Complete Profile →</Txt></TouchableOpacity>}</Card>
    <Txt style={s.bold}>Account settings</Txt>
    <Item icon="account-outline" title="Personal Information" subtitle="Name and gender" onPress={()=>navigation.navigate('RiderPersonalInformation')}/>
    <Item icon="phone-outline" title="Contact Information" subtitle="Email, phone and emergency contacts" onPress={()=>navigation.navigate('RiderContactInformation')}/>
    <Item icon="tune-variant" title="Rider Preferences" subtitle="Manage your ride preferences" onPress={()=>navigation.navigate('RiderPreferences')}/>
    <Item icon="history" title="Ride Activity & Ratings" subtitle="View your ride history" onPress={()=>navigation.navigate('RiderActivityRatings')}/>
    <Item icon="shield-outline" title="Safety & Security" subtitle="Password, verification and emergency contacts" onPress={()=>navigation.navigate('RiderSafetySecurity')}/>
  </AccountPage>;
}
