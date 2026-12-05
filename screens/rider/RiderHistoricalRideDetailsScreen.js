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
import { money, sampleHistory } from './RiderFlowHelpers';
export default function RiderHistoricalRideDetailsScreen({
  navigation,
  route,
}) {
  const { state } = useRider();
  const h = route.params?.item || state.history[0] || sampleHistory;
  const r = h.ride;
  const complete = h.status === 'RiderDroppedOff';
  return (
    <Page
      navigation={navigation}
      footer={<Btn onPress={() => navigation.goBack()}>Done</Btn>}
    >
      <Label style={s.orange}>
        {complete
          ? 'Completed'
          : h.status.replace(/^Rider/, '').replace(/([a-z])([A-Z])/g, '$1 $2')}
      </Label>
      <Title>Ride Details</Title>
      <Muted>
        Rawalpindi → Islamabad{`\n`}
        {h.date} · {h.departure}
        {complete ? ' – 8:45 PM' : ''}
      </Muted>
      <MapPanel
        kind="historical"
        pickup={h.pickup}
        destination={h.destination}
      />
      <Card>
        <Label>Trip details</Label>
        <Txt style={s.bold}>
          Pickup · {r.pickup} · {h.departure}
        </Txt>
        <Muted>
          Drop-off · {r.dropoff}
          {complete ? ' · 8:45 PM' : ''}
        </Muted>
      </Card>
      <Card>
        <Label>Journey details</Label>
        <View style={s.row}>
          {[
            [complete ? '15 min' : '—', 'Duration'],
            [complete ? '8.6 km' : '—', 'Distance'],
            [`${h.seats} seat`, 'Reserved'],
          ].map(([v, k]) => (
            <View key={k} style={s.flex}>
              <Txt style={s.bold}>{v}</Txt>
              <Muted>{k}</Muted>
            </View>
          ))}
        </View>
      </Card>
      <Card>
        <Label>Driver</Label>
        <Avatar ride={r} verified />
        <Txt>
          {r.car} · {r.color} · {r.plate}
        </Txt>
        {complete && (
          <Row
            left="Final contribution"
            right={money((r.price - 15) * h.seats)}
          />
        )}
      </Card>
      {h.rating && (
        <Card>
          <Txt>Your rating · {h.rating}/5</Txt>
          <Muted>{h.feedback}</Muted>
        </Card>
      )}
      {['RiderPickupMissed', 'RiderRiderCancelled'].includes(h.status) && (
        <Muted>Demo penalty recorded; no charge applied.</Muted>
      )}
    </Page>
  );
}
