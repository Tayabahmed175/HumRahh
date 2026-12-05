import React from 'react';
import {AccountPage,useAccount,Card,Value,Item,C} from '../../components/RiderAccountUI';
export default function AccountVerificationScreen({navigation}) {
  const {profile}=useAccount();return <AccountPage navigation={navigation} title="Account Verification" subtitle="View which account contact methods are verified.">
    <Card><Value label="Email address" color={profile.emailVerified?C.green:C.grey} value={`${profile.emailVerified?'Verified':'Not verified'} · ${profile.email||'Not added'}`}/><Value label="Phone number" color={profile.phoneVerified?C.green:C.grey} value={`${profile.phone||'Not added'} · ${profile.phoneVerified?'Verified':'Not verified'}`}/></Card>
    <Item title={profile.phone?'Verify phone number':'Add phone number'} subtitle="Verify your phone after adding it" onPress={()=>navigation.navigate('RiderAddPhoneNumber')}/>
    <Item title="Email verification" subtitle="Manage your account email" onPress={()=>navigation.navigate('RiderChangeEmail')}/>
  </AccountPage>;
}
