
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Alert,
  BackHandler,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import { useFocusEffect } from '@react-navigation/native';

import DriverMap from '../components/DriverMap';

import {
  useDriverRide,
} from '../context/DriverRideContext';

const ORANGE = '#E86A2A';
const BG = '#F8F6F2';
const DARK = '#161514';
const GREY = '#6E6C68';
const BORDER = '#E2DFDA';
const WHITE = '#FFFFFF';

const DRAWER_WIDTH = Math.min(
  312,
  Dimensions.get('window').width * 0.84
);

function MenuItem({
  icon,
  title,
  onPress,
  danger = false,
}) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuIcon}>
        <MaterialDesignIcons
          name={icon}
          size={22}
          color={danger ? ORANGE : DARK}
        />
      </View>

      <Text
        style={[
          styles.menuText,
          danger && { color: ORANGE },
        ]}
      >
        {title}
      </Text>

      <MaterialDesignIcons
        name="chevron-right"
        size={20}
        color={GREY}
      />
    </TouchableOpacity>
  );
}

function SectionLabel({ title }) {
  return (
    <Text style={styles.sectionLabel}>
      {title}
    </Text>
  );
}

export default function DriverNavigationDrawerScreen({
  navigation,
}) {
  const { ride } = useDriverRide();

  const isActive =
    ride.journeyStatus === 'in_progress' ||
    ride.journeyStatus === 'pickup_waiting';

  const hasRide = ride.published;

  function closeDrawer() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('DriverHome');
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          closeDrawer();
          return true;
        }
      );

      return () => subscription.remove();
    }, [navigation])
  );

  function goTo(screen) {
    navigation.navigate(screen);
  }

  function showComingSoon(feature) {
    Alert.alert(
      feature,
      'This feature will be connected in a later HumRah implementation.'
    );
  }

  function switchToRider() {
    if (isActive) {
      navigation.navigate('DriverSwitchModeBlocked');
      return;
    }

    Alert.alert(
      'Switch to Rider Mode',
      'Do you want to open Rider Home?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Switch Mode',
          onPress: () => {
            navigation.navigate('RiderHome');
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar
        backgroundColor={BG}
        barStyle="dark-content"
      />

      {/* DRIVER HOME BACKDROP */}

      <View style={styles.homeBackdrop}>
        <View style={styles.fakeHeader}>
          <Text style={styles.logo}>
            Hum
            <Text style={{ color: ORANGE }}>
              Rah
            </Text>
          </Text>
        </View>

        <View style={styles.modeContainer}>
          <Text style={styles.modeText}>
            ● DRIVER MODE
          </Text>
        </View>

        <Text style={styles.homeTitle}>
          {ride.pickup?.name || 'Rawalpindi'}
          {' → '}
          {ride.destination?.name || 'Islamabad'}
        </Text>

        <Text style={styles.homeSubtitle}>
          Your planned route · Seats open
        </Text>

        <View style={styles.mapContainer}>
          <DriverMap
            pickup={ride.pickup}
            destination={ride.destination}
            stopovers={ride.stopovers}
            height={280}
          />
        </View>
      </View>

      {/* DARK OVERLAY */}

      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={closeDrawer}
        accessibilityLabel="Close navigation drawer"
      />

      {/* NAVIGATION DRAWER */}

      <View style={styles.drawer}>
        {/* PROFILE HEADER */}

        <View style={styles.profileArea}>
          <TouchableOpacity
            style={styles.profileRow}
            onPress={() => goTo('DriverProfile')}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                TT
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileName}>
                Talal Tariq
              </Text>

              <Text style={styles.profileSubtitle}>
                Personal account
              </Text>
            </View>

            <MaterialDesignIcons
              name="chevron-right"
              size={19}
              color={GREY}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* SCROLLABLE MENU */}

        <ScrollView
          style={styles.menuScroll}
          contentContainerStyle={styles.menuContent}
          showsVerticalScrollIndicator={false}
        >
          {hasRide && (
            <>
              <SectionLabel title="UPCOMING RIDE" />

              <TouchableOpacity
                style={styles.upcomingCard}
                onPress={() =>
                  goTo('DriverPublishedRideDetails')
                }
              >
                <Text style={styles.upcomingTitle}>
                  {ride.pickup?.name || 'Rawalpindi'}
                  {' → '}
                  {ride.destination?.name || 'Islamabad'}
                </Text>

                <Text style={styles.upcomingSubtitle}>
                  {ride.departure === 'later'
                    ? `${ride.date} · ${ride.time}`
                    : 'Departure: Leave Now'}
                </Text>

                <Text style={styles.upcomingSubtitle}>
                  {ride.selectedSeats.length} seats available
                </Text>

                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>
                    {isActive
                      ? 'IN PROGRESS'
                      : 'PUBLISHED'}
                  </Text>
                </View>
              </TouchableOpacity>
            </>
          )}

          <SectionLabel title="QUICK ACTIONS" />

          <MenuItem
            icon="plus-circle-outline"
            title="Offer a Ride"
            onPress={() => goTo('DriverHome')}
          />

          <MenuItem
            icon="car-outline"
            title="My Rides"
            onPress={() => goTo('DriverMyRides')}
          />

          <MenuItem
            icon="calendar-clock-outline"
            title="Upcoming Rides"
            onPress={() => goTo('DriverMyRides')}
          />

          <MenuItem
            icon="account-group-outline"
            title="Regular Groups"
            onPress={() =>
              showComingSoon('Regular Groups')
            }
          />

          <View style={styles.divider} />

          <SectionLabel title="CITY TO CITY" />

          <MenuItem
            icon="highway"
            title="City-to-City Rides"
            onPress={() =>
              showComingSoon('City-to-City Rides')
            }
          />

          <View style={styles.divider} />

          <SectionLabel title="WITHIN CITY" />

          <MenuItem
            icon="map-marker-radius-outline"
            title="Within-City Rides"
            onPress={() =>
              showComingSoon('Within-City Rides')
            }
          />

          <View style={styles.divider} />

          <SectionLabel title="OTHER" />

          <MenuItem
            icon="bell-outline"
            title="Notifications"
            onPress={() =>
              showComingSoon('Notifications')
            }
          />

          <MenuItem
            icon="shield-check-outline"
            title="Safety"
            onPress={() =>
              showComingSoon('Safety')
            }
          />

          <MenuItem
            icon="cog-outline"
            title="Settings"
            onPress={() =>
              showComingSoon('Settings')
            }
          />

          <MenuItem
            icon="help-circle-outline"
            title="FAQs"
            onPress={() =>
              showComingSoon('FAQs')
            }
          />

          <MenuItem
            icon="headset"
            title="Customer Support"
            onPress={() =>
              showComingSoon('Customer Support')
            }
          />

          <View style={styles.divider} />

          <MenuItem
            icon="account-switch-outline"
            title="Switch to Rider Mode"
            danger
            onPress={switchToRider}
          />

          <Text style={styles.footerText}>
            HumRah · Different people. One shared journey.
          </Text>
        </ScrollView>
      </View>

      {/* CLOSE BUTTON */}

      <TouchableOpacity
        onPress={closeDrawer}
        style={styles.closeButton}
        accessibilityLabel="Close drawer"
      >
        <MaterialDesignIcons
          name="close"
          size={23}
          color={WHITE}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  homeBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BG,
    paddingTop: 24,
  },

  fakeHeader: {
    height: 56,
    marginHorizontal: 14,
    backgroundColor: WHITE,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    fontSize: 20,
    color: DARK,
    fontWeight: '800',
  },

  modeContainer: {
    alignItems: 'center',
    marginTop: 18,
  },

  modeText: {
    fontSize: 12,
    fontWeight: '700',
    color: DARK,
    borderColor: BORDER,
    borderWidth: 1,
    paddingVertical: 7,
    paddingHorizontal: 15,
    borderRadius: 30,
  },

  homeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: DARK,
    textAlign: 'center',
    marginTop: 17,
    marginHorizontal: 15,
  },

  homeSubtitle: {
    fontSize: 12,
    color: GREY,
    textAlign: 'center',
    marginTop: 7,
  },

  mapContainer: {
    marginHorizontal: 14,
    marginTop: 22,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },

  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: BG,
    borderRightWidth: 1,
    borderRightColor: BORDER,
    elevation: 15,
  },

  profileArea: {
    paddingTop: 38,
    paddingHorizontal: 23,
    paddingBottom: 20,
    backgroundColor: BG,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FCECE2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: ORANGE,
    fontSize: 18,
    fontWeight: '700',
  },

  profileName: {
    fontSize: 19,
    fontWeight: '700',
    color: DARK,
  },

  profileSubtitle: {
    color: GREY,
    fontSize: 12,
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 12,
  },

  menuScroll: {
    flex: 1,
  },

  menuContent: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },

  sectionLabel: {
    fontSize: 10,
    color: GREY,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 15,
    marginBottom: 10,
  },

  menuItem: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },

  menuIcon: {
    width: 27,
    alignItems: 'center',
  },

  menuText: {
    flex: 1,
    fontSize: 13,
    color: DARK,
    fontWeight: '600',
  },

  upcomingCard: {
    backgroundColor: WHITE,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    marginBottom: 10,
  },

  upcomingTitle: {
    fontSize: 13,
    color: DARK,
    fontWeight: '800',
    marginBottom: 8,
  },

  upcomingSubtitle: {
    color: GREY,
    fontSize: 11,
    marginTop: 3,
  },

  statusPill: {
    backgroundColor: '#FCECE2',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 11,
  },

  statusText: {
    color: ORANGE,
    fontSize: 10,
    fontWeight: '800',
  },

  footerText: {
    color: GREY,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 14,
  },

  closeButton: {
    position: 'absolute',
    top: 15,
    right: 11,
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: '#16151499',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
