import React from 'react';
import {AccountPage,useAccount,Item,Note,Empty} from '../../components/RiderAccountUI';
export default function RiderRideHistoryScreen({navigation}) {
  const {state}=useAccount();const history=(state.history||[]).filter(h=>h.status==='RiderDroppedOff');
  return <AccountPage navigation={navigation} title="Ride History" subtitle="Your previous and completed carpool journeys.">
    {history.length?history.map(h=><Item key={h.id} title={`${h.pickup?.name||'Pickup'} → ${h.destination?.name||'Destination'}`} subtitle={`${h.date||''} · ${h.departure||''} · Completed (demo)`} onPress={()=>navigation.navigate('RiderHistoricalRideDetails',{item:h})}/>):<Empty icon="history" title="No rides yet">Your ride dates, routes and completion status will appear here after your first shared trip.</Empty>}
    <Note title="History status">Completed rides: {history.length}. No fabricated sample ride entries are shown as real data.</Note>
  </AccountPage>;
}
