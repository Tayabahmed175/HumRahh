import React from 'react';

import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  DriverHeader,
  Card,
  BottomCTA,
  common,
} from '../components/DriverUI';

import { C } from '../theme';
import DriverMap from '../components/DriverMap';

import { useDriverRide } from '../context/DriverRideContext';

export default function DriverAcceptedRidersScreen({
  navigation,
}) {
  const { ride } = useDriverRide();
  const next = ride.accepted[0];

  return (
    <SafeAreaView
      style={common.page}
      edges={['top', 'bottom']}
    >
      <DriverHeader navigation={navigation} />

      <ScrollView
        contentContainerStyle={common.content}
      >
        <Text style={common.muted}>
          NEXT PICKUP
        </Text>

        <Text style={s.name}>
          {next?.name ||
            'No accepted riders yet'}
        </Text>

        <Text style={common.muted}>
          {next?.pickup ||
            'Waiting for requests'}
        </Text>

        <DriverMap
          pickup={ride.pickup}
          destination={ride.destination}
          stopovers={ride.stopovers}
          height={260}
        />

        <Text style={common.section}>
          Remaining pickups
        </Text>

        {next ? (
          <Card>
            <View style={s.row}>
              <Text style={s.avatar}>
                AR
              </Text>

              <View>
                <Text style={s.person}>
                  {next.name}
                </Text>

                <Text style={common.muted}>
                  NEXT PICKUP
                </Text>
              </View>
            </View>

            <Text
              style={[
                common.text,
                { marginTop: 15 },
              ]}
            >
              Pickup · {next.pickup}
            </Text>

            <Text style={common.muted}>
              Assigned seat ·{' '}
              {ride.selectedSeats[0] ||
                'Rear Left'}
            </Text>

            <Text
              style={s.links}
              onPress={() =>
                Alert.alert(
                  'Messaging demo',
                  'Connect SignalR chat when the backend is ready.'
                )
              }
            >
              Message | Call
            </Text>
          </Card>
        ) : (
          <Card>
            <Text style={common.muted}>
              Accept a request to view rider pickup information.
            </Text>
          </Card>
        )}

        <Text style={common.muted}>
          Live ETA and passenger tracking require GPS and backend integration.
        </Text>
      </ScrollView>

      <BottomCTA
        label="Navigate to Pickup"
        disabled={!next}
        onPress={() =>
          Alert.alert(
            'Navigation demo',
            'This screen previews pickup positions only. Turn-by-turn navigation and rider location will be connected later.'
          )
        }
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  name: {
    color: C.dark,
    fontSize: 22,
    fontWeight: '800',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  avatar: {
    backgroundColor: C.lightOrange,
    color: C.orange,
    borderRadius: 30,
    overflow: 'hidden',
    textAlign: 'center',
    textAlignVertical: 'center',
    width: 44,
    height: 44,
    fontSize: 14,
    fontWeight: '800',
  },

  person: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '800',
  },

  links: {
    marginTop: 18,
    color: C.orange,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
  },
});