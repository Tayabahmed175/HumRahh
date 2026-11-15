import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import {
  DriverHeader,
  PrimaryButton,
  common,
} from '../components/DriverUI';

import { useDriverRide } from '../context/DriverRideContext';
import { C } from '../theme';

export default function DriverPublishedWaitingScreen({
  navigation,
}) {
  const { ride } = useDriverRide();

  return (
    <SafeAreaView
      style={common.page}
      edges={['top', 'bottom']}
    >
      <DriverHeader
        navigation={navigation}
        back={false}
      />

      <View style={s.mode}>
        <Text style={s.modeText}>
          ● DRIVER MODE
        </Text>
      </View>

      <View style={s.center}>
        <MaterialDesignIcons
          name="check-circle-outline"
          color={C.green}
          size={80}
        />

        <Text style={s.title}>
          {ride.published
            ? 'Your ride is published'
            : 'No published ride yet'}
        </Text>

        <Text style={s.subtitle}>
          {ride.published
            ? 'Waiting for ride requests.'
            : 'Offer a ride from Driver Home first.'}
        </Text>

        <Text style={s.note}>
          Frontend demo only. The sample request is simulated.
          No live passengers can see this ride.
        </Text>
      </View>

      <View style={s.footer}>
        <PrimaryButton
          label="View Ride Requests"
          onPress={() => {
            if (ride.published) {
              navigation.navigate(
                'DriverRideRequests'
              );
            } else {
              Alert.alert(
                'No ride',
                'Publish a demo ride first.'
              );
            }
          }}
        />

        <Text
          style={s.link}
          onPress={() =>
            navigation.navigate(
              'DriverReviewPublish'
            )
          }
        >
          View ride details
        </Text>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  mode: {
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },

  modeText: {
    fontSize: 12,
    fontWeight: '800',
    color: C.dark,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: C.dark,
    textAlign: 'center',
    marginTop: 18,
  },

  subtitle: {
    color: C.grey,
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },

  note: {
    color: C.grey,
    fontSize: 12,
    marginTop: 24,
    textAlign: 'center',
    lineHeight: 20,
  },

  footer: {
    padding: 20,
    gap: 16,
  },

  link: {
    color: C.orange,
    textAlign: 'center',
    fontWeight: '700',
  },
});