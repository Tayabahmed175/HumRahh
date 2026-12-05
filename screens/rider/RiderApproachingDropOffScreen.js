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
import { useFlow, DemoNext, JOURNEY, JourneyCard } from './RiderFlowHelpers';
export default function RiderApproachingDropOffScreen({ navigation, route }) {
  const { state, ride, jump } = useFlow(navigation);
  const [kind, title, sub, next] = JOURNEY[route.name];
  const done = !next;
  const pickup = state.booking?.pickup || state.pickup,
    destination = state.booking?.destination || state.destination;
  return (
    <Page
      navigation={navigation}
      menu
      footer={
        done ? (
          <Btn
            variant="outline"
            icon="receipt-text-outline"
            onPress={() => navigation.navigate('RiderTripSummaryRateDriver')}
          >
            View Trip Summary
          </Btn>
        ) : (
          <SafetyActions pickup={pickup} destination={destination} />
        )
      }
    >
      <H2>{title}</H2>
      <Muted>{sub}</Muted>
      <MapPanel kind={kind} pickup={pickup} destination={destination} />
      <JourneyCard
        state={state}
        ride={ride}
        done={done}
        arrived={['arrived', 'dropped', 'approachdrop'].includes(kind)}
      />
      {next && <DemoNext jump={jump} next={next} />}
    </Page>
  );
}
