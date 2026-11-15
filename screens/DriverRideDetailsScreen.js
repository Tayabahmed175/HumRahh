import React from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  DriverHeader,
  Heading,
  Card,
  Chip,
  BottomCTA,
  common,
} from '../components/DriverUI';

import { C } from '../theme';
import { useDriverRide } from '../context/DriverRideContext';

export default function DriverRideDetailsScreen({
  navigation,
}) {
  const { ride, patch } = useDriverRide();

  function next() {
    if (
      !/^[0-9]+$/.test(ride.cost) ||
      Number(ride.cost) <= 0
    ) {
      Alert.alert(
        'Invalid contribution',
        'Enter a positive journey cost in PKR.'
      );
      return;
    }

    if (ride.departure === 'later') {
      const dt = new Date(
        `${ride.date}T${ride.time}:00`
      );

      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(ride.date) ||
        !/^\d{2}:\d{2}$/.test(ride.time) ||
        Number.isNaN(dt.getTime()) ||
        dt <= new Date()
      ) {
        Alert.alert(
          'Invalid departure',
          'Enter a future date YYYY-MM-DD and time HH:MM.'
        );
        return;
      }
    }

    navigation.navigate('DriverReviewPublish');
  }

  return (
    <SafeAreaView
      style={common.page}
      edges={['top', 'bottom']}
    >
      <DriverHeader navigation={navigation} />

      <Heading
        title="Ride details"
        subtitle="Set your departure details and preferences for this journey."
      />

      <ScrollView
        contentContainerStyle={common.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          style={common.muted}
          numberOfLines={2}
        >
          {ride.pickup?.name} → {ride.destination?.name}
        </Text>

        <Text style={common.muted}>
          {ride.stopovers.length
            ? `${ride.stopovers.length} stopovers`
            : 'No stopovers added · Stops are optional'}
        </Text>

        <Text style={common.section}>
          When are you leaving?
        </Text>

        <View style={s.row}>
          <Chip
            label="Leave Now"
            selected={ride.departure === 'now'}
            onPress={() =>
              patch({ departure: 'now' })
            }
          />

          <Chip
            label="Schedule for Later"
            selected={ride.departure === 'later'}
            onPress={() =>
              patch({ departure: 'later' })
            }
          />
        </View>

        {ride.departure === 'later' && (
          <Card>
            <Text style={s.label}>
              Date (YYYY-MM-DD)
            </Text>

            <TextInput
              value={ride.date}
              placeholder="2026-11-25"
              placeholderTextColor="#999"
              style={s.input}
              onChangeText={date =>
                patch({ date })
              }
            />

            <Text style={s.label}>
              Departure time (HH:MM)
            </Text>

            <TextInput
              value={ride.time}
              placeholder="08:30"
              placeholderTextColor="#999"
              style={s.input}
              onChangeText={time =>
                patch({ time })
              }
            />
          </Card>
        )}

        <Card>
          <Text style={common.section}>
            Journey Cost (PKR)
          </Text>

          <TextInput
            style={s.input}
            keyboardType="numeric"
            value={ride.cost}
            onChangeText={cost =>
              patch({ cost })
            }
            placeholder="1050"
            placeholderTextColor="#999"
          />

          <Text style={common.muted}>
            For demo planning only. Actual fare calculation belongs on the backend.
          </Text>

          <Text style={common.section}>
            Who can see this ride?
          </Text>

          <View style={s.row}>
            {[
              'Public',
              'Regular Groups',
            ].map(value => (
              <Chip
                key={value}
                label={value}
                selected={ride.visibility === value}
                onPress={() =>
                  patch({ visibility: value })
                }
              />
            ))}
          </View>
        </Card>

        <Text style={common.section}>
          Ride preferences
        </Text>

        <Text style={s.label}>
          Conversation · Optional
        </Text>

        <View style={s.wrap}>
          {[
            'No preference',
            'Quiet ride',
            'Happy to chat',
          ].map(value => (
            <Chip
              key={value}
              label={value}
              selected={ride.conversation === value}
              onPress={() =>
                patch({ conversation: value })
              }
            />
          ))}
        </View>

        <Card style={s.switchRow}>
          <Text style={common.text}>
            No smoking
          </Text>

          <Switch
            value={ride.noSmoking}
            onValueChange={noSmoking =>
              patch({ noSmoking })
            }
            trackColor={{
              true: C.orange,
            }}
          />
        </Card>

        <Text style={s.label}>
          Note for riders · Optional
        </Text>

        <TextInput
          multiline
          numberOfLines={3}
          style={[
            s.input,
            {
              height: 85,
              textAlignVertical: 'top',
            },
          ]}
          placeholder="Anything riders should know?"
          placeholderTextColor="#999"
          value={ride.note}
          onChangeText={note =>
            patch({ note })
          }
        />
      </ScrollView>

      <BottomCTA
        label="Review Ride"
        onPress={next}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  label: {
    color: C.grey,
    fontSize: 12,
    marginVertical: 8,
  },

  input: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 12,
    color: C.dark,
    backgroundColor: C.white,
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});