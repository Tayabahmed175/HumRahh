import React from 'react';
import {AccountPage,useAccount,Item} from '../../components/RiderAccountUI';
export default function ContactInformationScreen({navigation}) {
  const {profile,contacts}=useAccount();
  return <AccountPage navigation={navigation} title="Contact Information" subtitle="Manage email, phone and your emergency contacts.">
    <Item title="Email address" subtitle={`${profile.email||'Not added'} · ${profile.emailVerified?'Verified':'Not verified (demo)'}`} onPress={()=>navigation.navigate('RiderChangeEmail')}/>
    <Item title="Phone number" subtitle={profile.phone?`${profile.phone} · ${profile.phoneVerified?'Verified':'Not verified'}`:'Not added · Add phone number'} onPress={()=>navigation.navigate('RiderAddPhoneNumber')}/>
    <Item title="Emergency contacts" subtitle={`${contacts.length} ${contacts.length===1?'contact':'contacts'} · ${contacts.some(c=>c.primary)?'Primary contact added':'No primary contact'}`} onPress={()=>navigation.navigate('RiderEmergencyContacts')}/>
  </AccountPage>;
}
