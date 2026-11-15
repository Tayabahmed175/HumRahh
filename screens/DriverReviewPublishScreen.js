import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  DriverHeader,
  Heading,
  Card,
  InfoRow,
  BottomCTA,
  common,
} from '../components/DriverUI';

import { C } from '../theme';
import { useDriverRide } from '../context/DriverRideContext';

export default function DriverReviewPublishScreen({
  navigation,
}) {
  const { ride, patch } = useDriverRide();

  function publish() {
    if (
      !ride.pickup ||
      !ride.destination ||
      !ride.vehicle ||
      !ride.selectedSeats.length
    ) {
      Alert.alert(
        'Missing information',
        'Complete your route, vehicle and seats before publishing.'
      );
      return;
    }

    Alert.alert(
      'Publish Demo Ride',
      'This is a local prototype. No ride is being sent to real passengers.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Publish Demo',
          onPress: () => {
            patch({
              published: true,
              pendingRequest: true,
              accepted: [],
            });

            navigation.replace(
              'DriverPublishedWaiting'
            );
          },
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
        title="Review your ride"
        subtitle="Check the details before publishing."
      />

      <ScrollView
        contentContainerStyle={common.content}
      >
        <Card>
          <View style={s.between}>
            <Text style={s.title}>Route</Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate(
                  'DriverRouteStopovers'
                )
              }
            >
              <Text style={s.edit}>Edit</Text>
            </TouchableOpacity>
          </View>

          <Text style={s.address}>
            ● {ride.pickup?.name}
          </Text>

          {ride.stopovers.map((stop, i) => (
            <Text
              style={common.muted}
              key={stop.id || i}
            >
              {i + 1}. {stop.name}
            </Text>
          ))}

          <Text style={s.address}>
            ● {ride.destination?.name}
          </Text>

          <Text style={common.muted}>
            {ride.departure === 'now'
              ? 'Leave Now'
              : `${ride.date} · ${ride.time}`}
            {' · '}
            {ride.stopovers.length} stopovers
          </Text>
        </Card>

        <Text style={common.section}>
          Ride details
        </Text>

        <Card>
          <InfoRow
            label="Vehicle"
            value={
              ride.vehicle?.name ||
              'Not selected'
            }
            onPress={() =>
              navigation.navigate(
                'DriverVehicleSeats'
              )
            }
          />

          <InfoRow
            label="Seats"
            value={`${ride.selectedSeats.length} available`}
            onPress={() =>
              navigation.navigate(
                'DriverVehicleSeats'
              )
            }
          />

          <InfoRow
            label="Luggage"
            value={ride.luggage}
          />

          <InfoRow
            label="Visibility"
            value={ride.visibility}
          />

          <InfoRow
            label="Conversation"
            value={ride.conversation}
          />

          <InfoRow
            label="Smoking"
            value={
              ride.noSmoking
                ? 'Not allowed'
                : 'No restriction'
            }
          />
        </Card>

        <Card>
          <View style={s.between}>
            <Text style={s.title}>
              Journey Cost
            </Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate(
                  'DriverRideDetails'
                )
              }
            >
              <Text style={s.edit}>Edit</Text>
            </TouchableOpacity>
          </View>

          <Text style={s.cost}>
            PKR{' '}
            {Number(ride.cost).toLocaleString(
              'en-PK'
            )}
          </Text>

          <Text style={common.muted}>
            Driver-entered demo estimate, not a payment authorization.
          </Text>
        </Card>
      </ScrollView>

      <BottomCTA
        label="Publish Ride"
        onPress={publish}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  between: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 14,
    fontWeight: '800',
    color: C.dark,
  },

  edit: {
    color: C.orange,
    fontWeight: '700',
  },

  address: {
    fontSize: 13,
    color: C.dark,
    marginVertical: 9,
  },

  cost: {
    fontSize: 22,
    color: C.orange,
    fontWeight: '800',
    marginTop: 10,
  },
});