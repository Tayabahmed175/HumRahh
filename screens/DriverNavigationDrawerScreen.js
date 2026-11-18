
import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Dimensions, StatusBar, Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import {useDriverRide} from '../context/DriverRideContext';
import DriverMap from '../components/DriverMap';
import {C} from '../theme';

const orange = C.orange || '#E86A2A';
const bg = C.bg || '#F8F6F2';
const grey = C.grey || '#6E6C68';
const dark = C.dark || '#161514';
const border = C.border || '#E2DFDA';

const drawerWidth = Math.min(
  312,
  Dimensions.get('window').width * 0.84
);

function Entry({icon, label, onPress}) {
  return (
    <TouchableOpacity onPress={onPress} style={s.entry}>
      <MaterialDesignIcons name={icon} size={22} color={dark}/>
      <Text style={s.entryText}>{label}</Text>
      <MaterialDesignIcons name="chevron-right" size={20} color={grey}/>
    </TouchableOpacity>
  );
}

function Caption({children}) {
  return <Text style={s.caption}>{children}</Text>;
}

export default function DriverNavigationDrawerScreen({navigation}) {
  const {ride} = useDriverRide();
  const active = ['in_progress', 'pickup_waiting'].includes(
    ride.journeyStatus
  );

  const close = () =>
    navigation.canGoBack()
      ? navigation.goBack()
      : navigation.navigate('DriverHome');

  const go = screen => navigation.navigate(screen);

  const coming = name =>
    Alert.alert(name, 'This menu will be connected in a later version.');

  const switchMode = () => {
    if (active) {
      go('DriverSwitchModeBlocked');
      return;
    }
    Alert.alert('Switch to Rider Mode', 'Open Rider Home?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Switch', onPress: () => go('RiderHome')},
    ]);
  };

  return (
    <SafeAreaView style={s.page} edges={['top', 'bottom']}>
      <StatusBar backgroundColor={bg} barStyle="dark-content"/>

      <View style={s.backdrop}>
        <View style={s.topbar}>
          <Text style={s.logo}>
            Hum<Text style={{color: orange}}>Rah</Text>
          </Text>
        </View>
        <Text style={s.route}>
          {ride.pickup?.name || 'Rawalpindi'} →{' '}
          {ride.destination?.name || 'Islamabad'}
        </Text>
        <Text style={s.captionCentered}>
          Your planned route · Seats open
        </Text>
        <View style={s.map}>
          <DriverMap
            pickup={ride.pickup}
            destination={ride.destination}
            stopovers={ride.stopovers || []}
            height={280}
          />
        </View>
      </View>

      <TouchableOpacity
        style={s.scrim}
        onPress={close}
        activeOpacity={1}
        accessibilityLabel="Close navigation drawer"
      />

      <View style={s.drawer}>
        <TouchableOpacity
          style={s.profile}
          onPress={() => go('DriverProfile')}
        >
          <View style={s.avatar}>
            <Text style={s.initials}>AK</Text>
          </View>
          <View style={{flex: 1}}>
            <Text style={s.name}>Ahmed Khan</Text>
            <Text style={s.muted}>Personal account</Text>
          </View>
          <MaterialDesignIcons
            name="chevron-right" size={20} color={grey}
          />
        </TouchableOpacity>

        <View style={s.line}/>

        <ScrollView
          contentContainerStyle={s.menu}
          showsVerticalScrollIndicator={false}
        >
          <Caption>QUICK ACTIONS</Caption>

          <Entry
            icon="account-circle-outline"
            label="Profile"
            onPress={() => go('DriverProfile')}
          />
          <Entry
            icon="plus-circle-outline"
            label="Offer a Ride"
            onPress={() => go('DriverHome')}
          />
          <Entry
            icon="car-outline"
            label="My Rides"
            onPress={() => go('DriverMyRides')}
          />
          <Entry
            icon="calendar-clock-outline"
            label="Upcoming Rides"
            onPress={() => go('DriverMyRides')}
          />
          <Entry
            icon="account-group-outline"
            label="Regular Groups"
            onPress={() => coming('Regular Groups')}
          />

          <View style={s.line}/>
          <Caption>DRIVER ACCOUNT</Caption>

          <Entry
            icon="shield-check-outline"
            label="Verification Status"
            onPress={() => go('DriverVerificationStatus')}
          />
          <Entry
            icon="file-document-outline"
            label="Documents & Licenses"
            onPress={() => go('DriverDocuments')}
          />
          <Entry
            icon="car-multiple"
            label="My Vehicles"
            onPress={() => go('DriverMyVehicles')}
          />
          <Entry
            icon="tune-variant"
            label="Driving Preferences"
            onPress={() => go('DriverPreferences')}
          />
          <Entry
            icon="star-outline"
            label="Activity & Ratings"
            onPress={() => go('DriverActivityRatings')}
          />
          <Entry
            icon="history"
            label="Ride History"
            onPress={() => go('DriverRideHistory')}
          />

          <View style={s.line}/>
          <Caption>RIDES</Caption>

          <Entry
            icon="highway"
            label="City-to-City Rides"
            onPress={() => coming('City-to-City Rides')}
          />
          <Entry
            icon="map-marker-radius-outline"
            label="Within-City Rides"
            onPress={() => coming('Within-City Rides')}
          />

          <View style={s.line}/>
          <Caption>OTHER</Caption>

          <Entry
            icon="bell-outline"
            label="Notifications"
            onPress={() => coming('Notifications')}
          />
          <Entry
            icon="shield-outline"
            label="Safety"
            onPress={() => coming('Safety')}
          />
          <Entry
            icon="cog-outline"
            label="Settings"
            onPress={() => coming('Settings')}
          />
          <Entry
            icon="help-circle-outline"
            label="FAQs"
            onPress={() => coming('FAQs')}
          />
          <Entry
            icon="headset"
            label="Customer Support"
            onPress={() => coming('Customer Support')}
          />

          <View style={s.line}/>

          <Entry
            icon="account-switch-outline"
            label="Switch to Rider Mode"
            onPress={switchMode}
          />

          <Text style={s.footer}>
            HumRah · Different people. One shared journey.
          </Text>
        </ScrollView>
      </View>

      <TouchableOpacity style={s.close} onPress={close}>
        <MaterialDesignIcons name="close" color="#FFF" size={22}/>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: bg,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    paddingTop: 45,
  },
  topbar: {
    height: 56,
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 20,
    fontWeight: '800',
    color: dark,
  },
  route: {
    marginTop: 55,
    textAlign: 'center',
    fontSize: 21,
    fontWeight: '700',
    color: dark,
  },
  captionCentered: {
    textAlign: 'center',
    fontSize: 12,
    color: grey,
    marginTop: 8,
  },
  map: {
    marginHorizontal: 14,
    marginTop: 24,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.42)',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: drawerWidth,
    backgroundColor: bg,
    borderRightWidth: 1,
    borderColor: border,
    elevation: 12,
  },
  profile: {
    paddingTop: 37,
    paddingBottom: 21,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FCECE2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 18,
    fontWeight: '700',
    color: orange,
  },
  name: {
    fontSize: 19,
    fontWeight: '700',
    color: dark,
  },
  muted: {
    fontSize: 12,
    color: grey,
    marginTop: 4,
  },
  line: {
    height: 1,
    backgroundColor: border,
    marginVertical: 10,
  },
  menu: {
    paddingHorizontal: 22,
    paddingBottom: 36,
  },
  caption: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: grey,
    marginVertical: 10,
  },
  entry: {
    minHeight: 47,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  entryText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: dark,
  },
  close: {
    position: 'absolute',
    top: 15,
    right: 11,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16151499',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    fontSize: 10,
    color: grey,
    textAlign: 'center',
    marginTop: 22,
  },
});
