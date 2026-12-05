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
import { money, useFlow, Cancel, WAIT } from './RiderFlowHelpers';
export default function RiderDriverArrivedAtPickupScreen({
  navigation,
  route,
}) {
  const { state, ride, jump } = useFlow(navigation);
  const [kind, title, time, next] = WAIT[route.name];
  const pickup = route.name === 'RiderDriverArrivedAtPickup';
  return (
    <Page
      navigation={navigation}
      footer={
        <>
          <View
            style={{
              gap: 7,
              backgroundColor: C.white,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 13,
            }}
          >
            <Avatar ride={ride} verified />
            <Txt>
              {ride.car} · {ride.color}
            </Txt>
            <H2>{ride.plate}</H2>
            <Contact />
            <Cancel navigation={navigation} jump={jump} />
          </View>
        </>
      }
    >
      <MapPanel
        kind={kind}
        pickup={state.booking?.pickup || state.pickup}
        destination={state.booking?.destination || state.destination}
      />
      <H2>{title.replace('Ahmed', ride.name.split(' ')[0])}</H2>
      {pickup ? (
        <>
          <Muted>Please head to the vehicle now.</Muted>
          <Card>
            <View style={s.between}>
              <Muted>Driver waiting</Muted>
              <Title style={s.orange}>{time}</Title>
            </View>
          </Card>
        </>
      ) : (
        <>
          <Muted>Pickup</Muted>
          <H2>{ride.pickup}</H2>
          <Muted>
            {kind === 'waiting'
              ? '350 m from your selected pickup point'
              : `${ride.name.split(' ')[0]} is 120 m away`}
          </Muted>
          <View style={s.row}>
            <View style={s.flex}>
              <Muted>
                {kind === 'waiting' ? 'Estimated pickup' : 'Arriving in'}
              </Muted>
              <H2 style={kind === 'approaching' ? s.orange : null}>{time}</H2>
            </View>
            <View style={s.flex}>
              <Muted>Estimated Contribution</Muted>
              <H2>
                {money(ride.price * (state.booking?.seats || state.seats))}
              </H2>
            </View>
          </View>
        </>
      )}
      <Demo>
        {pickup ? (
          <Btn variant="outline" onPress={() => navigation.navigate(next)}>
            Verify your vehicle
          </Btn>
        ) : (
          <Btn variant="outline" onPress={() => jump(next)}>
            Simulate next trip stage
          </Btn>
        )}
        <Btn variant="outline" onPress={() => jump('RiderDriverCancelled')}>
          Simulate driver cancellation
        </Btn>
        {pickup && (
          <Btn variant="outline" onPress={() => jump('RiderPickupMissed')}>
            Simulate missed pickup
          </Btn>
        )}
      </Demo>
    </Page>
  );
}
