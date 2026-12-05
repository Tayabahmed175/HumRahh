import React from 'react';
import {AccountPage,useAccount,Card,Value,Note,Title,Muted} from '../../components/RiderAccountUI';
import {Line} from '../../components/RiderUI';
export default function RiderActivityRatingsScreen({navigation}) {
  const {state,profile}=useAccount();const completed=(state.history||[]).filter(h=>h.status==='RiderDroppedOff');
  return <AccountPage navigation={navigation} title="Ride Activity & Ratings" subtitle="Your completed shared journeys and reputation." action="View Ride History" onAction={()=>navigation.navigate('RiderRideHistory')}>
    <Card><Value label="Rider rating" value={profile.riderRating!=null?String(profile.riderRating):'Not rated yet'}/><Line/><Muted>COMPLETED RIDES</Muted><Title>{completed.length}</Title></Card>
    <Note title={completed.length?'Completed rides':'No completed rides yet'}>{completed.length?'Your completed demo rides appear in Ride History. Ratings you give drivers are not your rider rating.':'Your completed rides and ratings will appear here.'}</Note>
  </AccountPage>;
}
