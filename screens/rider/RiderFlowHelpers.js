import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, s, Icon, Txt, Muted, Label, Title, H2, Card, Line, Btn, Header, Badge, Page, Row, Avatar, Places, Trip, MapPanel, Chips, Field, Demo, Contact, SafetyActions } from '../../components/RiderUI';
import { useRider, RIDES, HOME, CURRENT, SADDAR, BLUE, BIIT, isActive } from '../../context/RiderContext';
export const money = n => `PKR ${n}`;
export const goHome = n => n.navigate('RiderHome');
export const valid = s => !!s.pickup && !!s.destination && s.pickup.coords.join(',') !== s.destination.coords.join(',');
export function useFlow(n) {
    const r = useRider();
    const { state, patch, transition } = r;
    const ride = state.booking?.ride || state.selectedRide || RIDES[0];
    const jump = target => {
        if (!isActive(state.booking)) {
            Alert.alert('No active ride', 'Find a ride to start a new demo booking.');
            n.navigate('RiderHome');
            return;
        }
        transition(target);
        n.replace(target);
    };
    const find = () => {
        if (!valid(state)) {
            Alert.alert('Choose your route', 'Select a different pickup and destination.');
            return;
        }
        if (isActive(state.booking)) {
            n.navigate('RiderSwitchModeBlocked');
            return;
        }
        patch({ selectedSeats: [] });
        n.navigate('RiderFindingARide');
    };
    return { ...r, ride, jump, find };
}
export function Cancel({ navigation, jump }) { return <Btn variant="black" onPress={() => Alert.alert('Cancel ride?', 'Your request will be cancelled in this demo.', [{ text: 'Keep ride', style: 'cancel' }, { text: 'Cancel ride', style: 'destructive', onPress: () => jump('RiderRiderCancelled') }])}>Cancel</Btn>; }
export function DriverCard({ ride, plate = false, selected = true }) { return <Card selected={selected}><View style={s.between}><View style={s.flex}><Avatar ride={ride} verified/></View>{plate && <View><H2>{ride.plate}</H2><Muted style={{ textAlign: 'right' }}>Plate</Muted></View>}</View>{plate && <Muted>♧  {ride.seats} seats available   ▣  {ride.car} · {ride.color}</Muted>}</Card>; }
export function DriverRoute({ ride, state, mode = 'request' }) { return <Card><Label>Route</Label><Txt>Rawalpindi → Islamabad</Txt><Label>Pickup</Label><Txt>{ride.pickup}</Txt><Muted style={s.center}>{mode === 'request' ? 'Estimated' : 'Scheduled'} pickup · {ride.pickupTime}</Muted><Label>Drop-off</Label><Txt>{ride.dropoff}</Txt><Muted style={s.center}>Seats · {state.booking?.seats || state.seats}</Muted></Card>; }
export function DemoNext({ jump, next, children }) { return <Demo>{next && <Btn variant="outline" onPress={() => jump(next)}>Simulate next trip stage</Btn>}{children}</Demo>; }
export function Sheet({ navigation, children, footer, background = true, kind = "details", ride = RIDES[0] }) { return <SafeAreaView style={{ flex: 1, backgroundColor: background ? '#B8B6B2' : '#202020' }}><StatusBar barStyle="dark-content"/><View style={{ flex: 1 }}>{background && <><Header navigation={navigation}/><Badge mode>RIDER MODE</Badge><View style={{ padding: 20, gap: 12 }}><H2>{kind === "verify" ? "Your driver has arrived" : "Ride Details"}</H2>{kind === "verify" ? <><Muted>{ride.name} is waiting at your pickup point.</Muted><Card><Txt>Driver is at your pickup</Txt><Muted style={s.center}>PICKUP WINDOW</Muted></Card></> : <DriverCard ride={ride} plate/>}</View></>}</View><View style={[s.sheet, { maxHeight: '82%' }]}><View style={s.handle}/><ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>{children}</ScrollView>{footer}</View></SafeAreaView>; }
export const WAIT = { RiderWaitingForDriver: ['waiting', 'Ahmed is on the way to your pickup', '8 min', 'RiderDriverApproaching'], RiderDriverApproaching: ['approaching', 'Ahmed is approaching', '2 min', 'RiderDriverArrivedAtPickup'], RiderDriverArrivedAtPickup: ['pickup', 'Ahmed is at your pickup', '04:32', 'RiderVehicleVerification'] };
export const JOURNEY = { RiderRiderOnboard: ['onboard', 'Your ride has started', "You're now on the way.", 'RiderActiveRide'], RiderActiveRide: ['active', 'Ride in progress', "You're on the way to your destination.", 'RiderApproachingDropOff'], RiderApproachingDropOff: ['approachdrop', 'Your stop is coming up', "You're almost at your destination.", 'RiderArrivedAtDropOff'], RiderArrivedAtDropOff: ['arrived', "You've arrived at your stop", 'Your destination has been reached.', 'RiderDroppedOff'], RiderDroppedOff: ['dropped', 'Ride completed', "You've been dropped off successfully.", null] };
export function JourneyCard({ state, ride, done, arrived }) { return <Card><Txt style={s.bold}>{ride.name} · ★ {ride.rating} · ✓ Verified</Txt><Txt>{ride.car} · {ride.color}</Txt><Muted>{ride.plate}</Muted><Line /><View style={s.row}><View style={[s.dot, { backgroundColor: C.border }]}/><Txt>{ride.pickup}</Txt></View><View style={s.row}><View style={s.dot}/><Txt style={arrived ? s.orange : null}>{ride.dropoff}{arrived ? ' ✓' : ''}</Txt></View><Line /><View style={s.between}><Icon name="car-seat" color={C.orange} size={30}/><View style={s.flex}><Muted>Your seat</Muted><Txt style={s.bold}>{state.booking?.selectedSeats?.join(', ') || 'Rear Left'}</Txt></View><View><Muted>{done ? 'Final' : 'Estimated'} contribution</Muted><Txt style={s.bold}>{money((done ? ride.price - 15 : ride.price) * (state.booking?.seats || state.seats))}</Txt></View></View></Card>; }
export const OUTCOMES = { RiderRequestDeclined: ['REQUEST DECLINED', "Your request wasn't accepted", "couldn't accept your request for this ride. You can choose another matching ride.", 'Not accepted'], RiderRequestExpired: ['REQUEST EXPIRED', 'Your request expired', "didn't respond before this request expired. You can choose another matching ride.", 'Request expired'], RiderRiderCancelled: ['RIDE CANCELLED', 'Your ride has been cancelled', 'Your booking is no longer active.', 'Cancellation policy applied'], RiderDriverCancelled: ['DRIVER CANCELLED', 'Your ride was cancelled', 'cancelled this ride. Your booking is no longer active.', 'Cancelled by driver'], RiderPickupMissed: ['PICKUP MISSED', 'You missed your pickup', 'The pickup waiting time ended before you were confirmed onboard.', 'Pickup window ended'] };
export const sampleHistory = { id: 'sample-history', ride: RIDES[0], pickup: SADDAR, destination: BLUE, seats: 1, selectedSeats: ['Rear Left'], date: '25 Sep 2026', departure: '8:30 PM', status: 'RiderDroppedOff' };
