import React, {
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import { C } from '../theme';
import DriverMap from '../components/DriverMap';

import LocationSearchModal from
  '../components/LocationSearchModal';

import { useDriverRide } from '../context/DriverRideContext';

import { fetchRoadRoute } from '../services/routing';

import {
  DriverHeader,
  Heading,
  Card,
  BottomCTA,
  common,
} from '../components/DriverUI';

export default function DriverRouteStopoversScreen({
  navigation,
}) {
  const { ride, patch } = useDriverRide();

  const [modal, setModal] = useState(false);
  const [road, setRoad] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [mapSelect, setMapSelect] = useState(false);

  useEffect(() => {
    let mounted = true;

    setBusy(true);
    setError('');
    setRoad(null);

    fetchRoadRoute([
      ride.pickup,
      ...ride.stopovers,
      ride.destination,
    ])
      .then(route => {
        if (mounted) setRoad(route);
      })
      .catch(e => {
        if (mounted) {
          setError(
            'Route unavailable: ' + e.message
          );
        }
      })
      .finally(() => {
        if (mounted) setBusy(false);
      });

    return () => {
      mounted = false;
    };
  }, [
    ride.pickup,
    ride.destination,
    ride.stopovers,
  ]);

  function add(place) {
    patch({
      stopovers: [
        ...ride.stopovers,
        place,
      ],
    });
  }

  function remove(index) {
    patch({
      stopovers: ride.stopovers.filter(
        (_, i) => i !== index
      ),
    });
  }

  return (
    <SafeAreaView
      style={common.page}
      edges={['top', 'bottom']}
    >
      <DriverHeader navigation={navigation} />

      <Heading
        title="Your route"
        subtitle="Review your journey and add stops along the way."
      />

      <ScrollView
        contentContainerStyle={common.content}
      >
        <Card>
          <Text style={s.hint}>
            CURRENT LOCATION
          </Text>

          <Text style={s.place}>
            {ride.pickup?.name}
          </Text>

          <View style={common.divider} />

          <Text style={s.hint}>
            DESTINATION
          </Text>

          <Text style={s.place}>
            {ride.destination?.name}
          </Text>
        </Card>

        {ride.stopovers.map((stop, index) => (
          <Card
            key={stop.id || index}
            style={s.stopCard}
          >
            <Text style={common.text}>
              {index + 1} · {stop.name}
            </Text>

            <TouchableOpacity
              onPress={() => remove(index)}
            >
              <MaterialDesignIcons
                name="close"
                size={23}
                color={C.orange}
              />
            </TouchableOpacity>
          </Card>
        ))}

        <TouchableOpacity
          onPress={() => setModal(true)}
          style={s.add}
        >
          <MaterialDesignIcons
            name="plus"
            color={C.orange}
            size={21}
          />

          <Text
            style={{
              color: C.orange,
              fontWeight: '700',
            }}
          >
            Add stopover
          </Text>
        </TouchableOpacity>

        <DriverMap
          pickup={ride.pickup}
          destination={ride.destination}
          stopovers={ride.stopovers}
          route={road}
          height={266}
          onLongPress={coords => {
            if (mapSelect) {
              add({
                id: String(Date.now()),
                name:
                  `${coords[1].toFixed(5)}, ` +
                  coords[0].toFixed(5),
                coords,
              });

              setMapSelect(false);
            }
          }}
        />

        <TouchableOpacity
          onPress={() =>
            setMapSelect(value => !value)
          }
        >
          <Text style={s.hint}>
            {mapSelect
              ? 'Long-press a location on the map to add a stop'
              : 'Select stopover on map instead'}
          </Text>
        </TouchableOpacity>

        {busy ? (
          <ActivityIndicator color={C.orange} />
        ) : road ? (
          <Text style={common.muted}>
            {road.km.toFixed(1)} km · approximately{' '}
            {Math.round(road.minutes)} min via roads
          </Text>
        ) : (
          <Text style={common.muted}>
            {error || 'Road routing not available.'}
          </Text>
        )}

        {!ride.stopovers.length && (
          <Text style={common.muted}>
            No stopovers added · Stops are optional.
          </Text>
        )}
      </ScrollView>

      <BottomCTA
        label="Continue"
        onPress={() =>
          navigation.navigate('DriverVehicleSeats')
        }
      />

      <LocationSearchModal
        visible={modal}
        title="Add a stopover"
        onClose={() => setModal(false)}
        onSelect={add}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  hint: {
    fontSize: 11,
    fontWeight: '600',
    color: C.grey,
    marginBottom: 5,
  },
  place: {
    fontSize: 14,
    color: C.dark,
    fontWeight: '600',
  },
  stopCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  add: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 1,
  },
});