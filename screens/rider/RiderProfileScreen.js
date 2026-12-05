import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, s, Icon, Txt, Muted, Label, Title, H2, Card, Line, Btn, Header, Badge, Page, Row, Avatar, Places, Trip, MapPanel, Chips, Field, Demo, Contact, SafetyActions } from '../../components/RiderUI';
import { useRider, RIDES, HOME, CURRENT, SADDAR, BLUE, BIIT, isActive } from '../../context/RiderContext';
export default function RiderProfileScreen({ navigation }) {
    const { state, patch } = useRider();
    const [editing, setEditing] = useState(null);
    const [draft, setDraft] = useState(state.profile);
    const completion = 60 + (state.profile.gender ? 20 : 0) + (state.profile.phone ? 20 : 0);
    const options = [['account-outline', 'Personal Information', 'Name and gender', 'personal'], ['phone-outline', 'Contact Information', 'Email, phone and emergency contacts', 'contact'], ['tune-variant', 'Rider Preferences', 'Manage your ride preferences', 'prefs'], ['history', 'Ride Activity & Ratings', 'View your ride history', 'history']];
    return <Page navigation={navigation} mode={false}><Title>Profile</Title><Card><View style={s.row}><View style={[s.avatar, { width: 60, height: 60 }]}><Title style={s.orange}>{state.profile.name.split(' ').map(x => x[0]).slice(0, 2).join('')}</Title></View><View style={s.flex}><H2>{state.profile.name}</H2><Muted>{state.profile.email}</Muted><Muted>Member since 2026</Muted></View></View><Txt style={s.orange}>● Rider Mode</Txt></Card><Card><Txt>Profile Completion</Txt><Title style={s.orange}>{completion}% Complete</Title><View style={{ height: 7, backgroundColor: C.border, borderRadius: 10 }}><View style={{ width: `${completion}%`, height: 7, backgroundColor: C.orange, borderRadius: 10 }}/></View><Muted>{completion === 100 ? 'Profile complete' : `Missing: ${[!state.profile.gender && 'Gender', !state.profile.phone && 'Phone number'].filter(Boolean).join(' · ')}`}</Muted><TouchableOpacity style={{ backgroundColor: '#FCEFE2', padding: 12, borderRadius: 9 }} onPress={() => { setDraft(state.profile); setEditing('all'); }}><Txt style={s.orange}>Complete Profile →</Txt></TouchableOpacity></Card><H2>Account settings</H2>{options.map(([icon, label, sub, key]) => <TouchableOpacity key={key} onPress={() => {
                if (key === 'history')
                    navigation.navigate('RiderMyRides', { tab: 'History' });
                else if (key === 'prefs')
                    navigation.navigate('RiderScheduleRide', { adjust: true });
                else {
                    setDraft(state.profile);
                    setEditing(key);
                }
            }}><Card><View style={s.row}><Icon name={icon} size={24} color={C.orange}/><View style={s.flex}><Txt>{label}</Txt><Muted>{sub}</Muted></View><Icon name="chevron-right" size={23} color={C.orange}/></View></Card></TouchableOpacity>)}{editing && <Card><H2>Edit profile</H2>{(editing === 'personal' ? ['name', 'gender'] : editing === 'contact' ? ['email', 'phone'] : ['name', 'gender', 'email', 'phone']).map(k => <Field key={k} label={k} value={draft[k]} onChangeText={v => setDraft(d => ({ ...d, [k]: v }))}/>)}<Btn disabled={!draft.name.trim()} onPress={() => { patch({ profile: draft }); setEditing(null); }}>Save</Btn><Btn variant="outline" onPress={() => setEditing(null)}>Cancel</Btn></Card>}</Page>;
}
