import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  DriverHeader,
  Heading,
  Card,
  PrimaryButton,
  common,
} from '../components/DriverUI';

import { useDriverRide } from '../context/DriverRideContext';
import { C } from '../theme';

const DEMO_RIDER = {
  id: 'demo-ali',
  name: 'Ali Raza',
  rating: '4.8',
  trips: 23,
  pickup: 'Saddar',
  destination: 'Blue Area',
  seatCount: 1,
  contribution: 250,
};

export default function DriverRideRequestsScreen({
  navigation,
}) {
  const {
    ride,
    patch,
    acceptRider,
  } = useDriverRide();

  function accept() {
    Alert.alert(
      'Accept Request',
      'Accept Ali Raza for this demo ride?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Accept',
          onPress: () => {
            acceptRider(DEMO_RIDER);

            navigation.navigate(
              'DriverAcceptedRiders'
            );
          },
        },
      ]
    );
  }

  function decline() {
    Alert.alert(
      'Decline Request',
      'Decline this simulated request?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: () =>
            patch({
              pendingRequest: false,
            }),
        },
      ]
    );
  }

  return (
    <SafeAreaView
      style={common.page}
      edges={['top', 'bottom']}
    >
      <DriverHeader navigation={navigation} />

      <Heading
        title="Ride Requests"
        subtitle="Ride #2841 · Review riders who want to join your journey."
      />

      <ScrollView
        contentContainerStyle={common.content}
      >
        <Text style={common.section}>
          {ride.published && ride.pendingRequest
            ? '1 request pending'
            : 'No pending requests'}
        </Text>

        {!!ride.published &&
          !!ride.pendingRequest && (
            <Card style={s.card}>
              <View style={s.row}>
                <View style={s.avatar}>
                  <Text style={s.avatarText}>
                    AR
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={s.name}>
                    Ali Raza
                  </Text>

                  <Text style={common.muted}>
                    ★ 4.8 · 23 rides
                  </Text>
                </View>

                <Text style={s.tag}>
                  Requested
                </Text>
              </View>

              <View style={common.divider} />

              <Text style={common.text}>
                ● Saddar, Rawalpindi
              </Text>

              <Text
                style={[
                  common.text,
                  { marginTop: 9 },
                ]}
              >
                ● Blue Area, Islamabad
              </Text>

              <Text
                style={[
                  common.muted,
                  { marginTop: 13 },
                ]}
              >
                1 seat · Strong route match (demo)
              </Text>

              <View style={s.money}>
                <Text style={common.muted}>
                  Estimated contribution
                </Text>

                <Text style={s.price}>
                  PKR 250
                </Text>
              </View>

              <Text style={common.muted}>
                This rider is sample UI data.
                There is no backend request yet.
              </Text>

              <View style={s.buttons}>
                <View style={{ flex: 1 }}>
                  <PrimaryButton
                    label="Decline"
                    secondary
                    onPress={decline}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <PrimaryButton
                    label="Accept"
                    onPress={accept}
                  />
                </View>
              </View>
            </Card>
          )}

        {ride.accepted.map(rider => (
          <Card key={rider.id}>
            <Text style={s.name}>
              {rider.name}
            </Text>

            <Text style={common.muted}>
              Accepted · {rider.seatCount} seat
            </Text>
          </Card>
        ))}

        <Text style={common.muted}>
          Previous requests (2) · Historical sample:
          Sana Iqbal (withdrawn), Fahad Malik (expired)
        </Text>

        <PrimaryButton
          secondary
          label="View Accepted Riders"
          onPress={() =>
            navigation.navigate(
              'DriverAcceptedRiders'
            )
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  card: {
    padding: 16,
  },

  row: {
    flexDirection: 'row',
    gap: 11,
    alignItems: 'center',
  },

  avatar: {
    width: 42,
    height: 42,
    backgroundColor: C.lightOrange,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: C.orange,
    fontWeight: '800',
  },

  name: {
    color: C.dark,
    fontWeight: '800',
    fontSize: 15,
  },

  tag: {
    color: C.orange,
    fontSize: 10,
    backgroundColor: C.lightOrange,
    padding: 6,
    borderRadius: 10,
  },

  money: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 14,
  },

  price: {
    fontSize: 15,
    color: C.dark,
    fontWeight: '800',
  },

  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 15,
  },
});