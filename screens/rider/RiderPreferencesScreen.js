import React,{useState} from 'react';
import {View} from 'react-native';
import {AccountPage,useAccount,useFormExit,Card,Options,Empty,Note,Txt,s} from '../../components/RiderAccountUI';
export default function RiderPreferencesScreen({navigation}) {
  const {state,patch}=useAccount();const original={driverPref:state.driverPref||'No preference',coPref:state.coPref||'No preference',luggage:state.luggage||'None',preferences:state.preferences||[]};
  const [editing,setEditing]=useState(false);const [draft,setDraft]=useState(original);const dirty=editing&&JSON.stringify(draft)!==JSON.stringify(original);useFormExit(navigation,dirty);
  const filled=original.preferences.length>0||original.driverPref!=='No preference'||original.coPref!=='No preference'||original.luggage!=='None';
  const fields=[['Driver preference','driverPref',['No preference','Male','Female']],['Co-rider preference','coPref',['No preference','Male only','Female only']],['Luggage','luggage',['None','Small bag','Large bag']],['Ride preferences','preferences',['No smoking','Quiet ride','AC preferred','No pets','Music allowed']]];
  function action(){if(!editing){setEditing(true);return;}patch(draft);setEditing(false);}
  return <AccountPage navigation={navigation} title="Rider Preferences" subtitle="Preferences help match suitable shared journeys. All are optional." action={editing?'Save Preferences':filled?'Edit Preferences':'Add Preferences'} onAction={action}>
    {editing?<Card>{fields.map(([title,key,values])=><View key={key} style={{gap:8,marginBottom:6}}><Txt style={s.bold}>{title}</Txt><Options values={values} value={draft[key]} multi={key==='preferences'} onChange={v=>setDraft(d=>({...d,[key]:v}))}/></View>)}</Card>:filled?<Card>{fields.map(([title,key])=><View key={key} style={{gap:4}}><Txt style={s.bold}>{title}</Txt><Txt>{Array.isArray(original[key])?original[key].join(', ')||'None':original[key]}</Txt></View>)}</Card>:<Empty icon="tune-variant" title="No preferences added yet.">Add ride preferences to personalize your search, or continue without them.</Empty>}
    <Note title="Optional settings">Preferences never prevent your profile from being 100% complete. Changes apply to the existing rider search state for this session.</Note>
  </AccountPage>;
}
