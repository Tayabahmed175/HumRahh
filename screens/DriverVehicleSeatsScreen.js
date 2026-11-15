import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import { C } from '../theme';

import {
  DriverHeader,
  Heading,
  Card,
  Chip,
  BottomCTA,
  common,
} from '../components/DriverUI';

import { useDriverRide } from '../context/DriverRideContext';

const VEHICLES = [
  {
    id: 'car1',
    name: 'Toyota Corolla',
    reg: 'ABC-123',
    year: 2022,
    capacity: 4,
  },
  {
    id: 'car2',
    name: 'Honda Civic',
    reg: 'ICT-456',
    year: 2021,
    capacity: 4,
  },
  {
    id: 'car3',
    name: 'Suzuki Swift',
    reg: 'RWP-782',
    year: 2023,
    capacity: 4,
  },
  {
    id: 'bike1',
    name: 'Honda CD 70',
    reg: 'RIL-208',
    year: 2023,
    capacity: 1,
  },
];

const SEATS = [
  'Front Passenger',
  'Rear Left',
  'Rear Middle',
  'Rear Right',
];

const LUGGAGE = [
  'No luggage',
  'Small',
  'Medium',
  'Extra Large',
];

export default function DriverVehicleSeatsScreen({
  navigation,
}) {
  const { ride, patch } = useDriverRide();

  const [seatModal, setSeatModal] =
    useState(false);

  const selected = ride.vehicle;

  function selectVehicle(vehicle) {
    patch({
      vehicle,
      selectedSeats: [],
      luggage: 'Small',
    });

    setSeatModal(true);
  }

  function toggleSeat(seat) {
    const next = ride.selectedSeats.includes(seat)
      ? ride.selectedSeats.filter(
          item => item !== seat
        )
      : [...ride.selectedSeats, seat];

    patch({
      selectedSeats: next,
    });
  }

  function continueNext() {
    if (!ride.vehicle) {
      Alert.alert(
        'Choose vehicle',
        'Please select the vehicle you are sharing.'
      );
      return;
    }

    if (!ride.selectedSeats.length) {
      Alert.alert(
        'Choose seats',
        'Select at least one available passenger seat.'
      );
      return;
    }

    navigation.navigate('DriverRideDetails');
  }

  return (
    <SafeAreaView
      style={common.page}
      edges={['top', 'bottom']}
    >
      <DriverHeader navigation={navigation} />

      <Heading
        title="Choose your vehicle"
        subtitle="Select the vehicle you're using for this journey."
      />

      <ScrollView
        contentContainerStyle={common.content}
      >
        {VEHICLES.map(vehicle => (
          <TouchableOpacity
            key={vehicle.id}
            onPress={() => selectVehicle(vehicle)}
          >
            <Card
              style={[
                s.vehicle,
                selected?.id === vehicle.id && {
                  borderColor: C.orange,
                },
              ]}
            >
              <View style={s.vehicleIcon}>
                <MaterialDesignIcons
                  name={
                    vehicle.capacity === 1
                      ? 'motorbike'
                      : 'car-side'
                  }
                  size={28}
                  color={C.orange}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={s.vehicleName}>
                  {vehicle.name}
                </Text>

                <Text style={common.muted}>
                  {vehicle.reg} · {vehicle.year}
                </Text>

                <Text style={common.muted}>
                  {vehicle.capacity} passenger{' '}
                  {vehicle.capacity > 1
                    ? 'seats'
                    : 'seat'}
                </Text>
              </View>

              <MaterialDesignIcons
                name={
                  selected?.id === vehicle.id
                    ? 'radiobox-marked'
                    : 'radiobox-blank'
                }
                color={C.orange}
                size={21}
              />
            </Card>
          </TouchableOpacity>
        ))}

        {selected && (
          <TouchableOpacity
            onPress={() => setSeatModal(true)}
          >
            <Card>
              <Text style={s.vehicleName}>
                {ride.selectedSeats.length} seats available
              </Text>

              <Text style={common.muted}>
                Luggage: {ride.luggage} · Tap to edit seat selection
              </Text>
            </Card>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Vehicle registration',
              'Add vehicle will connect to the driver vehicle API.'
            )
          }
        >
          <Text style={s.add}>
            + Add another vehicle
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomCTA
        label="Continue"
        onPress={continueNext}
      />

      {seatModal && (
        <View style={s.overlay}>
          <View style={s.sheet}>
            <TouchableOpacity
              style={s.close}
              onPress={() => setSeatModal(false)}
            >
              <MaterialDesignIcons
                name="close"
                size={25}
                color={C.dark}
              />
            </TouchableOpacity>

            <Text style={s.sheetTitle}>
              {selected?.name || 'Choose seats'}
            </Text>

            <Text style={common.muted}>
              Choose available passenger seats.
              The driver's seat cannot be selected.
            </Text>

            <Text style={common.section}>
              FRONT OF VEHICLE
            </Text>

            <View style={s.seatsGrid}>
              {(selected?.capacity === 1
                ? ['Rear Passenger']
                : SEATS
              ).map(seat => (
                <Chip
                  key={seat}
                  label={seat}
                  selected={ride.selectedSeats.includes(
                    seat
                  )}
                  onPress={() => toggleSeat(seat)}
                />
              ))}

              <Chip
                label="Driver · Occupied"
                selected={false}
                onPress={() => {}}
              />
            </View>

            <Text style={s.vehicleName}>
              {ride.selectedSeats.length} seats available
            </Text>

            <Text style={common.section}>
              Luggage allowance
            </Text>

            <View style={s.seatsGrid}>
              {LUGGAGE.map(option => (
                <Chip
                  key={option}
                  label={option}
                  selected={ride.luggage === option}
                  onPress={() =>
                    patch({ luggage: option })
                  }
                />
              ))}
            </View>

            <TouchableOpacity
              style={s.confirm}
              onPress={() => setSeatModal(false)}
            >
              <Text style={s.confirmText}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  vehicle: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    minHeight: 118,
  },

  vehicleIcon: {
    backgroundColor: C.lightOrange,
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  vehicleName: {
    fontSize: 15,
    color: C.dark,
    fontWeight: '800',
    marginBottom: 8,
  },

  add: {
    color: C.orange,
    fontSize: 14,
    fontWeight: '700',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#00000077',
    justifyContent: 'flex-end',
  },

  sheet: {
    backgroundColor: C.bg,
    padding: 22,
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    maxHeight: '90%',
  },

  close: {
    alignSelf: 'flex-end',
  },

  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: C.dark,
    marginBottom: 9,
  },

  seatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    marginBottom: 10,
  },

  confirm: {
    marginTop: 15,
    backgroundColor: C.orange,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  confirmText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 16,
  },
});