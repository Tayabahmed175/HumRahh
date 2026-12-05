import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, s, Icon, Txt, Muted, Label, Title, H2, Card, Line, Btn, Header, Badge, Page, Row, Avatar, Places, Trip, MapPanel, Chips, Field, Demo, Contact, SafetyActions } from '../../components/RiderUI';
import { useRider, RIDES, HOME, CURRENT, SADDAR, BLUE, BIIT, isActive } from '../../context/RiderContext';
export default function RiderSavedRoutesScreen({ navigation }) {
    const { state, patch, removeRoute } = useRider();
    const useRoute = r => {
        if (isActive(state.booking)) {
            navigation.navigate('RiderSwitchModeBlocked');
            return;
        }
        patch({ pickup: r.pickup, destination: r.destination, selectedSeats: [] });
        navigation.navigate('RiderFindingARide');
    };
    return <Page navigation={navigation}><Title>Saved Routes</Title><Muted>Quickly reuse the routes you travel most.</Muted><Btn variant="outline" onPress={() => navigation.navigate('RiderSaveRoute')}>+ Save New Route</Btn>{state.saved.map(r => <Card key={r.id}><H2>{r.name || 'Saved route'}</H2><View style={s.row}><View style={[s.dot, { backgroundColor: C.green }]}/><View style={s.flex}><Label>From</Label><Txt>{r.pickup.name}</Txt>{r.pickup.detail && <Muted>{r.pickup.detail}</Muted>}</View></View><View style={s.row}><View style={s.dot}/><View style={s.flex}><Label style={s.orange}>To</Label><Txt style={s.bold}>{r.destination.name}</Txt>{r.destination.detail && <Muted>{r.destination.detail}</Muted>}</View></View><View style={s.row}><Btn style={s.flex} onPress={() => useRoute(r)}>Find a Ride</Btn><Btn variant="outline" onPress={() => Alert.alert(r.name || 'Saved route', 'Manage saved route', [{ text: 'Edit', onPress: () => navigation.navigate('RiderEditSavedRoute', { id: r.id }) }, { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Delete route?', 'This removes the route from your saved list.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => removeRoute(r.id) }]) }, { text: 'Cancel', style: 'cancel' }])}>···</Btn></View></Card>)}{!state.saved.length && <Muted>No saved routes yet.</Muted>}</Page>;
}
