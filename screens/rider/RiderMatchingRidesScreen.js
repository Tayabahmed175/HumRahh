import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  C,
  s,
  Icon,
  Txt,
  Muted,
  Label,
  Title,
  H2,
  Card,
  Line,
  Btn,
  Header,
  Badge,
  Page,
  Row,
  Avatar,
  Places,
  Trip,
  MapPanel,
  Chips,
  Field,
  Demo,
  Contact,
  SafetyActions,
} from '../../components/RiderUI';
import {
  useRider,
  RIDES,
  HOME,
  CURRENT,
  SADDAR,
  BLUE,
  BIIT,
  isActive,
} from '../../context/RiderContext';
import { money } from './RiderFlowHelpers';
export default function RiderMatchingRidesScreen({ navigation }) {
  const { state, patch } = useRider();
  const rides = RIDES.filter(r => r.seats >= state.seats);
  const current =
    rides.find(r => r.id === state.selectedRide.id) ||
    rides[0] ||
    state.selectedRide;
  return (
    <Page
      navigation={navigation}
      menu
      footer={
        <>
          <View style={s.between}>
            <Txt>
              {current.name} · {current.departure}
            </Txt>
            <Icon name="shield-check-outline" color={C.grey} size={19} />
          </View>
          <Btn
            disabled={!rides.some(r => r.id === current.id)}
            onPress={() => {
              patch({ selectedRide: current, selectedSeats: [] });
              navigation.navigate('RiderRideDetails');
            }}
          >
            View Ride
          </Btn>
        </>
      }
    >
      <H2>Rawalpindi → Islamabad</H2>
      <Muted>
        ◷ {state.date} · {state.departure} · {state.seats} seat
        {state.seats > 1 ? 's' : ''}
      </Muted>
      <View style={[s.between, { marginTop: 16 }]}>
        <View>
          <H2>Matching Rides</H2>
          <Muted>{rides.length} rides match your route</Muted>
        </View>
        <TouchableOpacity
          style={[s.card, { padding: 10 }]}
          onPress={() =>
            navigation.navigate('RiderScheduleRide', { adjust: true })
          }
        >
          <Icon name="tune-variant" size={23} color={C.dark} />
        </TouchableOpacity>
      </View>
      {rides.map(r => (
        <TouchableOpacity
          key={r.id}
          onPress={() => patch({ selectedRide: r, selectedSeats: [] })}
        >
          <Card selected={current.id === r.id}>
            <View style={s.between}>
              <View style={s.flex}>
                <Avatar ride={r} />
              </View>
              <View>
                <H2>{r.departure}</H2>
                <Muted style={{ textAlign: 'right' }}>Departure</Muted>
              </View>
            </View>
            <Txt>
              ♧ Pickup: {r.pickup} · {r.distance} away
            </Txt>
            <Txt>⊙ Drop-off: {r.dropoff}</Txt>
            <Muted>
              ♧ {r.seats} seats available ▣ {r.car}
            </Muted>
            <View style={s.between}>
              <Txt style={{ color: C.orange, fontSize: 12, fontWeight: '600' }}>
                {r.match}% route match
              </Txt>
              <View>
                <Muted style={{ textAlign: 'right' }}>Est. Contribution</Muted>
                <Txt style={{ textAlign: 'right', fontWeight: '600' }}>
                  {money(r.price * state.seats)}
                </Txt>
              </View>
            </View>
          </Card>
        </TouchableOpacity>
      ))}
      {!rides.length && (
        <Btn onPress={() => navigation.navigate('RiderNoMatchingRides')}>
          No matching rides
        </Btn>
      )}
    </Page>
  );
}
