import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, s, Icon, Txt, Muted, Label, Title, H2, Card, Line, Btn, Header, Badge, Page, Row, Avatar, Places, Trip, MapPanel, Chips, Field, Demo, Contact, SafetyActions } from '../../components/RiderUI';
import { useRider, RIDES, HOME, CURRENT, SADDAR, BLUE, BIIT, isActive } from '../../context/RiderContext';
import { sampleHistory } from './RiderFlowHelpers';
export default function RiderMyRidesScreen({ navigation, route }) {
    const { state } = useRider();
    const [tab, setTab] = useState(route.params?.tab || 'Upcoming');
    useEffect(() => {
        if (route.params?.tab)
            setTab(route.params.tab);
    }, [route.params?.tab]);
    const b = state.booking;
    const history = [...state.history, sampleHistory];
    return <Page navigation={navigation} menu><Title>My Rides</Title><View style={s.row}>{['Upcoming', 'History'].map(t => <Btn key={t} style={s.flex} variant={tab === t ? 'primary' : 'outline'} onPress={() => setTab(t)}>{t}</Btn>)}</View>{tab === 'Upcoming' ? <>{isActive(b) ? <><Label style={s.orange}>Active ride</Label><Card selected><Txt style={s.bold}>Rawalpindi → Islamabad</Txt><Avatar ride={b.ride}/><Txt>♧  Pickup · {b.ride.pickup}</Txt><Txt>⊙  Drop-off · {b.ride.dropoff}</Txt><Muted>{b.seats} seat · {b.status.replace(/^Rider/, '').replace(/([a-z])([A-Z])/g, '$1 $2')}</Muted><TouchableOpacity onPress={() => navigation.navigate(b.status)}><Txt style={s.orange}>View Active Ride →</Txt></TouchableOpacity></Card></> : <Card><Muted>No active booking. Find a ride to create a demo request.</Muted></Card>}<Label>Upcoming</Label>{['Tomorrow · 8:30 AM', 'Today · 8:30 PM'].map((when, i) => <Card key={when} selected><Txt style={s.bold}>Rawalpindi → Islamabad</Txt><View style={s.between}><View style={s.flex}><Avatar ride={RIDES[0]}/></View><Muted>{when}</Muted></View><Txt>♧  Pickup · Saddar</Txt><Txt>⊙  Drop-off · Blue Area</Txt><Muted>1 seat · Sample booking</Muted><TouchableOpacity onPress={() => navigation.navigate('RiderHistoricalRideDetails', { item: { ...sampleHistory, id: `sample-${i}`, date: when, status: 'Sample upcoming' } })}><Txt style={s.orange}>View Ride →</Txt></TouchableOpacity></Card>)}</> : history.map(h => <TouchableOpacity key={h.id} onPress={() => navigation.navigate('RiderHistoricalRideDetails', { item: h })}><Card><Label style={s.orange}>{h.status === 'RiderDroppedOff' ? 'Completed' : h.status.replace(/^Rider/, '').replace(/([a-z])([A-Z])/g, '$1 $2')}</Label><Txt style={s.bold}>Rawalpindi → Islamabad</Txt><Avatar ride={h.ride}/><Muted>{h.date} · {h.departure}</Muted><Muted>Pickup · {h.ride.pickup} · Drop-off · {h.ride.dropoff}</Muted><Txt style={s.orange}>View Ride →</Txt></Card></TouchableOpacity>)}</Page>;
}
