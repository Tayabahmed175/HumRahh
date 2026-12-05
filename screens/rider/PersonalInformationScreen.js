import React from 'react';
import {AccountPage, useAccount, Card, Value} from '../../components/RiderAccountUI';
import {Line} from '../../components/RiderUI';
export default function PersonalInformationScreen({navigation}) {
  const {profile}=useAccount();
  return <AccountPage navigation={navigation} title="Personal Information" subtitle="Manage your personal account details. Rider demo only." action="Edit Information" onAction={()=>navigation.navigate('RiderEditPersonalInformation')}>
    <Card><Value label="Full legal name" value={profile.name}/><Line/><Value label="Gender" value={profile.gender}/></Card>
  </AccountPage>;
}
