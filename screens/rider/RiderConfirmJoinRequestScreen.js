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
import { money, valid, Sheet } from './RiderFlowHelpers';
export default function RiderConfirmJoinRequestScreen({ navigation }) {
  const { state, start } = useRider();
  const ride = state.selectedRide;
  return (
    <Sheet
      navigation={navigation}
      ride={ride}
      footer={
        <>
          <Btn
            disabled={
              !valid(state) ||
              state.selectedSeats.length !== state.seats ||
              isActive(state.booking)
            }
            onPress={() => {
              start();
              navigation.replace('RiderRequestPending');
            }}
          >
            Send Request
          </Btn>
          <Btn variant="outline" onPress={() => navigation.goBack()}>
            Not Now
          </Btn>
        </>
      }
    >
      <H2>Confirm Join Request</H2>
      <Muted>Review your ride details before sending the request.</Muted>
      <Txt>{ride.name}</Txt>
      <Muted>☆ {ride.rating} · Verified</Muted>
      <Line />
      <Label>Your journey</Label>
      <Muted>Pickup</Muted>
      <Txt>{ride.pickup} · 350 m away</Txt>
      <Muted>Drop-off</Muted>
      <Txt>{ride.dropoff}</Txt>
      <Line />
      <Row left="Seats requested" right={`${state.seats} seat`} />
      <Row left="Estimated pickup" right={ride.pickupTime} />
      <Row
        left="Estimated contribution"
        right={money(ride.price * state.seats)}
      />
      <Muted>Final contribution may adjust based on the shared journey.</Muted>
      <Line />
      <Muted>
        The driver must accept your request before your seat is confirmed.
      </Muted>
    </Sheet>
  );
}
