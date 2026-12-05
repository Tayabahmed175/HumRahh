import React from 'react';
import {AccountPage,useAccount,Item,Note} from '../../components/RiderAccountUI';
export default function SafetySecurityScreen({navigation}) {
  const {profile}=useAccount();return <AccountPage navigation={navigation} title="Safety & Security" subtitle="Protect your account and manage safety settings.">
    <Item title="Change password" subtitle="Update your account password securely" onPress={()=>navigation.navigate('RiderChangePassword')}/>
    <Item title="Account verification" subtitle={`${profile.emailVerified?'Email verified':'Email not verified'} · ${profile.phone?'Phone added':'Phone not added'}`} onPress={()=>navigation.navigate('RiderAccountVerification')}/>
    <Item title="Emergency contacts" subtitle="Manage your trusted contacts" onPress={()=>navigation.navigate('RiderEmergencyContacts')}/>
    <Note title="Account security">Use verified contact information and avoid sharing your password or authentication codes. Account authentication and live safety services are not connected.</Note>
  </AccountPage>;
}
