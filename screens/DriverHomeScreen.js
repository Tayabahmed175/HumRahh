
import React, {useState} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import {C} from '../theme';

import DriverMap from '../components/DriverMap';

import LocationSearchModal from
  '../components/LocationSearchModal';

import {
  DriverHeader,
  Card,
  PrimaryButton,
  common,
} from '../components/DriverUI';

import {
  useDriverRide,
} from '../context/DriverRideContext';

import {
  useDriverVerification,
} from '../context/DriverVerificationContext';

export default function DriverHomeScreen({
  navigation,
}) {
  const {ride, patch} = useDriverRide();

  const {
    isVerified,
    demoVerified,
  } = useDriverVerification();

  const [target, setTarget] = useState(null);

  const [pickOnMap, setPickOnMap] =
    useState('pickup');

  function update(key, place) {
    if (!key) {
      return;
    }

    patch({
      [key]: place,
    });

    setPickOnMap(
      key === 'pickup'
        ? 'destination'
        : 'pickup',
    );
  }

  function handleOfferRide() {
    // Verification must happen before ride creation.
    if (!isVerified) {
      navigation.navigate('DriverOfferGate');
      return;
    }

    // Verified in demo mode or approved by backend.
    if (!ride.pickup || !ride.destination) {
      Alert.alert(
        'Add Locations',
        'Choose your pickup and destination before offering a ride.',
      );
      return;
    }

    navigation.navigate('DriverRouteStopovers');
  }

  function quick(title, icon, onPress) {
    return (
      <TouchableOpacity
        style={s.quick}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={s.quickIcon}>
          <MaterialDesignIcons
            name={icon}
            size={22}
            color={C.orange}
          />
        </View>

        <Text style={s.quickText}>
          {title}
        </Text>
      </TouchableOpacity>
    );
  }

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

        {demoVerified && (
          <Text style={s.demoStatus}>
            Demo Verification Complete
          </Text>
        )}
      </View>

      <Card style={s.locationCard}>
        <TouchableOpacity
          onPress={() => setTarget('pickup')}
          style={s.locationRow}
          activeOpacity={0.7}
        >
          <View
            style={[
              s.dot,
              {backgroundColor: C.green},
            ]}
          />

          <View style={{flex: 1}}>
            <Text style={s.small}>
              CURRENT LOCATION
            </Text>

            <Text
              style={s.value}
              numberOfLines={1}
            >
              {ride.pickup?.name ||
                'Your current location'}
            </Text>
          </View>

          <MaterialDesignIcons
            name="magnify"
            size={19}
            color={C.grey}
          />
        </TouchableOpacity>

        <View style={common.divider}/>

        <TouchableOpacity
          onPress={() =>
            setTarget('destination')
          }
          style={s.locationRow}
          activeOpacity={0.7}
        >
          <View
            style={[
              s.dot,
              {backgroundColor: C.orange},
            ]}
          />

          <View style={{flex: 1}}>
            <Text style={s.small}>
              DESTINATION
            </Text>

            <Text
              style={s.value}
              numberOfLines={1}
            >
              {ride.destination?.name ||
                'Where are you going?'}
            </Text>
          </View>

          <MaterialDesignIcons
            name="magnify"
            size={19}
            color={C.grey}
          />
        </TouchableOpacity>
      </Card>

      <View style={s.mapBox}>
        <DriverMap
          pickup={ride.pickup}
          destination={ride.destination}
          height="100%"
          onLongPress={coords =>
            update(pickOnMap, {
              id: String(Date.now()),
              name:
                `${coords[1].toFixed(5)}, ` +
                coords[0].toFixed(5),
              coords,
            })
          }
        />

        <Text style={s.mapHelp}>
          Hold on map to choose {pickOnMap}
        </Text>
      </View>

      <View style={s.sheet}>
        <View style={s.handle}/>

        <Text style={s.quickTitle}>
          Quick Actions
        </Text>

        <View style={s.quickRow}>
          {quick(
            'My Rides',
            'car-outline',
            () =>
              navigation.navigate('DriverMyRides'),
          )}

          {quick(
            'Regular Groups',
            'account-group-outline',
            () =>
              Alert.alert(
                'Coming Soon',
                'Regular Groups will be connected later.',
              ),
          )}

          {quick(
            'Saved Routes',
            'map-marker-path',
            () =>
              Alert.alert(
                'Coming Soon',
                'Saved Routes will be connected later.',
              ),
          )}
        </View>

        <PrimaryButton
          label="Offer a Ride"
          onPress={handleOfferRide}
        />
      </View>

      <LocationSearchModal
        visible={!!target}
        title={`Search ${target || ''}`}
        onClose={() => setTarget(null)}
        onSelect={place => {
          if (target) {
            update(target, place);
          }

          setTarget(null);
        }}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  mode: {
    minHeight: 68,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
  },

  modeText: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 50,
    color: C.dark,
    fontSize: 12,
    fontWeight: '800',
  },

  demoStatus: {
    fontSize: 10,
    fontWeight: '700',
    color: C.green,
    marginTop: 5,
  },

  locationCard: {
    marginHorizontal: 20,
    paddingVertical: 14,
    height: 136,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 39,
  },

  dot: {
    height: 15,
    width: 15,
    borderRadius: 8,
  },

  small: {
    color: C.grey,
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 3,
  },

  value: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '600',
  },

  mapBox: {
    flex: 1,
    minHeight: 130,
    marginTop: 16,
    marginHorizontal: 20,
  },

  mapHelp: {
    position: 'absolute',
    bottom: 13,
    alignSelf: 'center',
    fontSize: 10,
    color: C.dark,
    backgroundColor: '#FFFFFFD9',
    borderRadius: 16,
    padding: 7,
  },

  sheet: {
    backgroundColor: 'white',
    padding: 19,
    paddingTop: 10,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  handle: {
    backgroundColor: C.border,
    width: 44,
    height: 4,
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 17,
  },

  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: C.dark,
  },

  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 13,
    marginBottom: 19,
  },

  quick: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },

  quickIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.lightOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickText: {
    fontSize: 11,
    color: C.grey,
    fontWeight: '600',
  },
});
