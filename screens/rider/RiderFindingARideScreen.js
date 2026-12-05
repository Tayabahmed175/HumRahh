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
export default function RiderFindingARideScreen({ navigation }) {
  const { state } = useRider();
  useEffect(() => {
    const t = setTimeout(
      () =>
        navigation.replace(
          RIDES.some(r => r.seats >= state.seats)
            ? 'RiderMatchingRides'
            : 'RiderNoMatchingRides',
        ),
      2500,
    );
    return () => clearTimeout(t);
  }, [navigation, state.seats]);
  return (
    <Page
      navigation={navigation}
      mode={false}
      footer={
        <Btn variant="outline" onPress={() => navigation.goBack()}>
          Cancel Search
        </Btn>
      }
    >
      <Title style={[s.center, { fontSize: 26 }]}>Finding your ride</Title>
      <Muted style={s.center}>
        Looking for drivers travelling{`\n`}along your route
      </Muted>
      <View style={{ height: 20 }} />
      <MapPanel
        kind="finding"
        height={282}
        pickup={state.pickup}
        destination={state.destination}
      />
      <Muted style={[s.center, { marginVertical: 10 }]}>
        Checking nearby routes...
      </Muted>
      <Trip pickup={state.pickup} destination={state.destination} />
      <Demo>
        <Btn
          variant="outline"
          onPress={() => navigation.replace('RiderNoMatchingRides')}
        >
          Simulate no matches
        </Btn>
      </Demo>
    </Page>
  );
}
