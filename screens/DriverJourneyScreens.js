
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
import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import { C } from '../theme';
import DriverMap from '../components/DriverMap';
import {
  DriverHeader,
  Heading,
  Card,
  PrimaryButton,
  BottomCTA,
  InfoRow,
  common,
} from '../components/DriverUI';
import { useDriverRide } from '../context/DriverRideContext';

const DEMO_LOCATION = 'Saddar · Main Entrance';

function Screen({ navigation, title, subtitle, children, button, onNext }) {
  return (
    <SafeAreaView style={common.page} edges={['top', 'bottom']}>
      <DriverHeader navigation={navigation} />
      <Heading title={title} subtitle={subtitle} />
      <ScrollView contentContainerStyle={common.content}>
        {children}
      </ScrollView>
      {button && (
        <BottomCTA label={button} onPress={onNext} />
      )}
    </SafeAreaView>
  );
}

function Tag({ text, color = C.orange }) {
  return (
    <View style={[s.tag, { borderColor: color }]}>
      <Text style={[s.tagText, { color }]}>{text}</Text>
    </View>
  );
}

function RiderCard({ rider, state, pickup, seat, navigation }) {
  return (
    <Card>
      <View style={s.personRow}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>
            {(rider?.name || 'Rider')
              .split(' ')
              .map(x => x[0])
              .slice(0, 2)
              .join('')}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.personName}>
            {rider?.name || 'Passenger'}
          </Text>
          <Text style={common.muted}>★ {rider?.rating || '4.8'}</Text>
        </View>
        <Tag text={state} />
      </View>
      <View style={common.divider} />
      <InfoRow label="Pickup" value={pickup || DEMO_LOCATION} />
      <InfoRow label="Assigned seat" value={seat || 'Front Passenger'} />

      <View style={s.actions}>
        <TouchableOpacity
          onPress={() => Alert.alert(
            'Messaging',
            'SignalR passenger chat will be connected with the backend.'
          )}
        >
          <Text style={s.link}>Message</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => Alert.alert(
            'Calling',
            'Passenger calling is not connected in this demo.'
          )}
        >
          <Text style={s.link}>Call</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

function RideMap({ ride, height = 245 }) {
  return (
    <DriverMap
      pickup={ride.pickup}
      destination={ride.destination}
      stopovers={ride.stopovers}
      height={height}
    />
  );
}

function DemoNotice() {
  return (
    <Text style={common.muted}>
      Frontend prototype — location, waiting and trip changes are not
      transmitted to real passengers.
    </Text>
  );
}

// 1 — Navigate to Pickup
export function DriverNavigatePickupScreen({ navigation }) {
  const { ride } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title="Navigate to Pickup"
      subtitle={`Next pickup · ${rider?.name || 'Passenger'}`}
      button="I've Arrived at Pickup"
      onNext={() => navigation.navigate('DriverPickupWaiting')}
    >
      <Card>
        <Text style={s.heading}>{rider?.name || 'Passenger'}</Text>
        <InfoRow label="Pickup" value={rider?.pickup || 'Saddar'} />
        <InfoRow label="Destination" value={rider?.destination || 'Blue Area'} />
      </Card>
      <RideMap ride={ride} height={330} />
      <DemoNotice />
    </Screen>
  );
}

// 2 — Pickup Waiting
export function DriverPickupWaitingScreen({ navigation }) {
  const { ride } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title={`Waiting for ${rider?.name || 'Passenger'}`}
      subtitle="You're at the pickup point."
      button="Confirm Rider Onboard"
      onNext={() =>
        Alert.alert(
          'Confirm Passenger',
          `Is ${rider?.name || 'the passenger'} inside the vehicle?`,
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Confirm',
              onPress: () => navigation.replace('DriverRiderOnboard'),
            },
          ]
        )
      }
    >
      <RideMap ride={ride} height={260} />
      <RiderCard
        rider={rider}
        state="Waiting"
        pickup={rider?.pickup || DEMO_LOCATION}
        seat={ride.selectedSeats[0]}
        navigation={navigation}
      />
      <TouchableOpacity
        style={s.option}
        onPress={() => navigation.navigate('DriverRiderNoShow')}
      >
        <MaterialDesignIcons name="account-off-outline" size={20} color={C.orange} />
        <Text style={s.link}>Rider didn't show up</Text>
      </TouchableOpacity>
      <DemoNotice />
    </Screen>
  );
}

// 3 — Rider Onboard
export function DriverRiderOnboardScreen({ navigation }) {
  const { ride, patch } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title={`${rider?.name || 'Passenger'} is onboard`}
      subtitle="Pickup confirmed."
      button="Continue Ride"
      onNext={() => {
        patch({ journeyStatus: 'in_progress' });
        navigation.replace('DriverActiveRide');
      }}
    >
      <Card>
        <View style={s.personRow}>
          <MaterialDesignIcons name="check-circle" size={32} color={C.green} />
          <View style={{ flex: 1 }}>
            <Text style={s.heading}>Passenger onboard</Text>
            <Text style={common.muted}>Ready to continue the journey</Text>
          </View>
          <Tag text="ONBOARD" color={C.green} />
        </View>
      </Card>
      <RideMap ride={ride} />
      <RiderCard
        rider={rider}
        state="ONBOARD"
        pickup={rider?.pickup}
        seat={ride.selectedSeats[0]}
        navigation={navigation}
      />
      <Card>
        <Text style={s.heading}>Next stop</Text>
        <Text style={common.muted}>
          {ride.destination?.name || 'Islamabad'}
        </Text>
      </Card>
    </Screen>
  );
}

// 4 — Active Ride
export function DriverActiveRideScreen({ navigation }) {
  const { ride } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title="Ride in progress"
      subtitle={`${ride.accepted.length} rider(s) on this journey`}
      button="Continue to Drop-off"
      onNext={() => navigation.navigate('DriverArrivedDropoff')}
    >
      <Card>
        <Text style={common.muted}>NEXT DROP-OFF</Text>
        <Text style={s.big}>
          {rider?.destination || ride.destination?.name || 'Islamabad'}
        </Text>
        <Tag text="ACTIVE JOURNEY" color={C.green} />
      </Card>
      <RideMap ride={ride} height={300} />
      <Card>
        <InfoRow label="Riders onboard" value={String(ride.accepted.length)} />
        <InfoRow label="Vehicle" value={ride.vehicle?.name || 'Toyota Corolla'} />
        <InfoRow label="Available seats" value={String(ride.selectedSeats.length)} />
      </Card>
      <TouchableOpacity
        style={s.option}
        onPress={() => navigation.navigate('DriverRiderCancelled')}
      >
        <Text style={s.link}>Preview rider cancellation state</Text>
      </TouchableOpacity>
      <DemoNotice />
    </Screen>
  );
}

// 5 — Arrived at Drop-off
export function DriverArrivedDropoffScreen({ navigation }) {
  const { ride } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title="Arrived at drop-off"
      subtitle={rider?.destination || 'Passenger drop-off point'}
      button="Confirm Drop-off"
      onNext={() =>
        Alert.alert(
          'Confirm Drop-off',
          `Has ${rider?.name || 'the rider'} safely exited the vehicle?`,
          [
            { text: 'Not Yet', style: 'cancel' },
            {
              text: 'Confirm',
              onPress: () => navigation.replace('DriverDropoffSummary'),
            },
          ]
        )
      }
    >
      <RideMap ride={ride} height={280} />
      <Card>
        <Text style={common.muted}>CURRENT DROP-OFF</Text>
        <Text style={s.big}>
          {rider?.destination || 'Blue Area'}
        </Text>
      </Card>
      <RiderCard
        rider={rider}
        state="DROP-OFF"
        pickup={rider?.pickup}
        seat={ride.selectedSeats[0]}
        navigation={navigation}
      />
    </Screen>
  );
}

// 6 — Rider Drop-off Summary
export function DriverDropoffSummaryScreen({ navigation }) {
  const { ride } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title={`${rider?.name || 'Rider'} dropped off`}
      subtitle={rider?.destination || 'Drop-off complete'}
      button="Continue Ride"
      onNext={() => navigation.replace('DriverFinalDestination')}
    >
      <Card>
        <MaterialDesignIcons
          name="check-circle-outline"
          size={55}
          color={C.green}
        />
        <Text style={s.heading}>{rider?.name || 'Passenger'}</Text>
        <Text style={common.muted}>✓ Dropped off</Text>
        <View style={common.divider} />
        <InfoRow label="Pickup" value={rider?.pickup || 'Saddar'} />
        <InfoRow label="Drop-off" value={rider?.destination || 'Blue Area'} />
        <InfoRow
          label="Estimated contribution"
          value={`PKR ${rider?.contribution || 250}`}
        />
      </Card>
      <DemoNotice />
    </Screen>
  );
}

// 7 — Final Destination
export function DriverFinalDestinationScreen({ navigation }) {
  const { ride } = useDriverRide();

  return (
    <Screen
      navigation={navigation}
      title="All riders dropped off"
      subtitle={`${ride.accepted.length} rider(s) served`}
      button="Complete Ride"
      onNext={() =>
        Alert.alert('Complete Ride', 'Finish this demo journey?', [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Complete',
            onPress: () => navigation.replace('DriverRideCompleted'),
          },
        ])
      }
    >
      <Card>
        <Text style={common.muted}>YOUR DESTINATION</Text>
        <Text style={s.big}>
          {ride.destination?.name || 'Islamabad'}
        </Text>
        <Tag text="DESTINATION REACHED" color={C.green} />
      </Card>
      <RideMap ride={ride} height={290} />
      <Card>
        <Text style={s.heading}>All rider stops are complete</Text>
        <Text style={common.muted}>
          Your final destination has been reached.
          No unresolved passenger stops remain in this demo.
        </Text>
      </Card>
    </Screen>
  );
}

// 8 — Ride Completed
export function DriverRideCompletedScreen({ navigation }) {
  const { ride, patch } = useDriverRide();
  const total = Number(ride.cost || 0);
  const contributions = ride.accepted.reduce(
    (sum, rider) => sum + Number(rider.contribution || 0),
    0
  );

  return (
    <Screen
      navigation={navigation}
      title="Ride completed"
      subtitle="You've reached your destination."
      button="Done"
      onNext={() => {
        patch({ journeyStatus: 'completed', published: false });
        navigation.navigate('DriverHome');
      }}
    >
      <Card>
        <View style={s.personRow}>
          <MaterialDesignIcons name="check-circle" size={27} color={C.green} />
          <Text style={s.heading}>Journey Summary</Text>
          <Tag text="COMPLETED" color={C.green} />
        </View>
        <View style={common.divider} />
        <Text style={s.body}>{ride.pickup?.name || 'Rawalpindi'}</Text>
        <Text style={common.muted}>↓</Text>
        <Text style={s.body}>{ride.destination?.name || 'Islamabad'}</Text>
        <Text style={common.muted}>
          {ride.accepted.length} rider(s) served
        </Text>
      </Card>
      <Card>
        <Text style={s.heading}>Cost Summary</Text>
        <InfoRow label="Final journey cost" value={`PKR ${total.toLocaleString()}`} />
        <InfoRow label="Rider contributions (demo)" value={`PKR ${contributions.toLocaleString()}`} />
        <InfoRow label="Your share (estimate)" value={`PKR ${Math.max(0, total - contributions).toLocaleString()}`} />
      </Card>
      <Card>
        <Text style={s.heading}>Ride Together Again</Text>
        <Text style={common.muted}>
          Invite passengers from this journey to a regular carpool group.
        </Text>
        <TouchableOpacity
          style={s.option}
          onPress={() => navigation.navigate('DriverInviteParticipants')}
        >
          <Text style={s.link}>Invite Riders →</Text>
        </TouchableOpacity>
      </Card>
      <PrimaryButton
        label="View in My Rides"
        secondary
        onPress={() => navigation.navigate('DriverMyRides')}
      />
    </Screen>
  );
}

// 9 — Rider Didn't Show Up
export function DriverRiderNoShowScreen({ navigation }) {
  const { ride, patch } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title="Rider didn't show up"
      subtitle={`Pickup issue · ${rider?.name || 'Passenger'}`}
      button="Confirm No-Show"
      onNext={() =>
        Alert.alert(
          'Confirm No-Show',
          'Mark this passenger as not present in the demo?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Confirm',
              onPress: () => {
                patch({ accepted: ride.accepted.slice(1) });
                navigation.replace('DriverFinalDestination');
              },
            },
          ]
        )
      }
    >
      <Card>
        <Text style={s.heading}>Pickup waiting</Text>
        <Text style={common.muted}>
          Confirm you are at the correct pickup location and have
          attempted to contact the passenger.
        </Text>
        <InfoRow label="Passenger" value={rider?.name || 'Passenger'} />
        <InfoRow label="Pickup" value={rider?.pickup || 'Saddar'} />
      </Card>
      <DemoNotice />
    </Screen>
  );
}

// 10 — Rider Cancelled
export function DriverRiderCancelledScreen({ navigation }) {
  const { ride, patch } = useDriverRide();
  const rider = ride.accepted[0];

  return (
    <Screen
      navigation={navigation}
      title="Rider cancelled"
      subtitle="This passenger has been removed from the journey."
      button="Continue Ride"
      onNext={() => {
        patch({ accepted: ride.accepted.slice(1) });
        navigation.replace('DriverFinalDestination');
      }}
    >
      <Card>
        <Text style={s.heading}>{rider?.name || 'Passenger'}</Text>
        <Tag text="CANCELLED BY RIDER" />
        <View style={common.divider} />
        <Text style={common.muted}>
          This is a preview of the cancellation state.
          The remaining route will need recalculation.
        </Text>
      </Card>
    </Screen>
  );
}

// 11 — Driver Cancelled Ride
export function DriverRideCancelledScreen({ navigation }) {
  const { ride, patch } = useDriverRide();

  return (
    <Screen
      navigation={navigation}
      title="Ride cancelled"
      subtitle="This ride is no longer active."
      button="Back to Home"
      onNext={() => {
        patch({ published: false, journeyStatus: 'cancelled' });
        navigation.navigate('DriverHome');
      }}
    >
      <Card>
        <Tag text="CANCELLED" />
        <InfoRow label="From" value={ride.pickup?.name || 'Rawalpindi'} />
        <InfoRow label="To" value={ride.destination?.name || 'Islamabad'} />
        <InfoRow label="Journey cost" value={`PKR ${ride.cost || 0}`} />
      </Card>
      <Text style={common.muted}>
        Real cancellation notifications and policies require backend support.
      </Text>
    </Screen>
  );
}

const s = StyleSheet.create({
  heading: {
    color: C.dark,
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 7,
  },
  big: {
    fontSize: 22,
    fontWeight: '800',
    color: C.dark,
    marginVertical: 8,
  },
  body: {
    color: C.dark,
    fontWeight: '600',
    fontSize: 14,
    marginVertical: 6,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: C.lightOrange,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: C.orange,
    fontWeight: '800',
  },
  personName: {
    fontSize: 15,
    color: C.dark,
    fontWeight: '800',
  },
  tag: {
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginVertical: 8,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 18,
  },
  link: {
    color: C.orange,
    fontWeight: '700',
    fontSize: 13,
  },
  option: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingVertical: 12,
  },
});
