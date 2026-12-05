import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, s, Icon, Txt, Muted, Label, Title, H2, Card, Line, Btn, Header, Badge, Page, Row, Avatar, Places, Trip, MapPanel, Chips, Field, Demo, Contact, SafetyActions } from '../../components/RiderUI';
import { useRider, RIDES, HOME, CURRENT, SADDAR, BLUE, BIIT, isActive } from '../../context/RiderContext';
import { useFlow } from './RiderFlowHelpers';
export default function RiderNoMatchingRidesScreen({ navigation }) { const { state, find } = useFlow(navigation); return <Page navigation={navigation} footer={<Btn onPress={find}>Try Again</Btn>}><View style={{ height: 35 }}/><Title>No rides match your preferences</Title><Muted style={s.center}>We couldn't find a suitable ride along your route right now.</Muted><View style={{ height: 15 }}/><Trip pickup={state.pickup} destination={state.destination} detail={`${state.seats} seat · Instant`}/><Btn variant="outline" onPress={() => navigation.navigate('RiderScheduleRide', { adjust: true })}>Adjust Preferences</Btn><Btn variant="outline" onPress={() => navigation.navigate('RiderScheduleRide')}>Schedule for Later</Btn></Page>; }
