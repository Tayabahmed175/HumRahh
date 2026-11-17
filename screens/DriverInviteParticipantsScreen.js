
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { C } from '../theme';
import {
  DriverHeader,
  Heading,
  Card,
  PrimaryButton,
  common,
} from '../components/DriverUI';
import { useDriverRide } from '../context/DriverRideContext';

export default function DriverInviteParticipantsScreen({ navigation }) {
  const { ride } = useDriverRide();
  const [selected, setSelected] = useState([]);

  const people = ride.accepted;

  function toggle(id) {
    setSelected(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  }

  function invite() {
    if (!selected.length) {
      Alert.alert('Select Riders', 'Choose at least one passenger.');
      return;
    }

    Alert.alert(
      'Invitations Preview',
      `${selected.length} rider invitation(s) selected. Sending invitations requires backend integration.`,
      [{ text: 'OK', onPress: () => navigation.navigate('DriverMyRides') }]
    );
  }

  return (
    <SafeAreaView style={common.page} edges={['top', 'bottom']}>
      <DriverHeader navigation={navigation} />
      <Heading
        title="Invite Riders to Group"
        subtitle="Select passengers from your completed ride."
      />

      <ScrollView contentContainerStyle={common.content}>
        <Card>
          <Text style={s.title}>
            Participants · {selected.length} Selected
          </Text>

          <View style={s.row}>
            <TouchableOpacity
              onPress={() => setSelected(people.map(p => p.id))}
            >
              <Text style={s.action}>Select All</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setSelected([])}>
              <Text style={s.action}>Clear</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {people.length === 0 && (
          <Card>
            <Text style={common.muted}>
              No ride participants are available in this demo.
            </Text>
          </Card>
        )}

        {people.map(person => (
          <TouchableOpacity
            key={person.id}
            onPress={() => toggle(person.id)}
          >
            <Card style={s.person}>
              <View style={s.avatar}>
                <Text style={s.avatarText}>
                  {person.name?.slice(0, 2).toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.title}>{person.name}</Text>
                <Text style={common.muted}>Completed Ride</Text>
              </View>
              <Text style={s.check}>
                {selected.includes(person.id) ? '☑' : '☐'}
              </Text>
            </Card>
          </TouchableOpacity>
        ))}

        <Text style={common.muted}>
          Group: BIIT Evening Commute · Demo
        </Text>

        <PrimaryButton
          label="Invite to Group"
          disabled={!selected.length}
          onPress={invite}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  title: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '800',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 17,
  },
  action: {
    color: C.orange,
    fontSize: 13,
    fontWeight: '700',
  },
  person: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.lightOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: C.orange,
    fontWeight: '800',
  },
  check: {
    fontSize: 25,
    color: C.orange,
  },
});
