
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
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
  InfoRow,
  common,
} from '../components/DriverUI';
import { useDriverRide } from '../context/DriverRideContext';

const PAGES = {
  DriverMyRides: {
    title: 'My Rides',
    subtitle: 'Current & Upcoming · History',
    rows: [
      ['ACTIVE RIDE', 'Your shared journey'],
      ['UPCOMING RIDES', 'Published / waiting for riders'],
      ['HISTORY', 'Completed and cancelled rides'],
    ],
    actions: [
      ['View Active Ride', 'DriverActiveRide'],
      ['Published Ride Details', 'DriverPublishedRideDetails'],
      ['View Ride History', 'DriverRideHistory'],
    ],
  },
  DriverPublishedRideDetails: {
    title: 'Published Ride',
    subtitle: 'Journey Overview',
    rows: [
      ['Route', 'Saddar, Rawalpindi → Blue Area, Islamabad'],
      ['Stopovers', 'Review your planned stops'],
      ['Riders', 'Accepted and pending requests'],
      ['Vehicle', 'Registered vehicle'],
      ['Seats', 'Booked and available'],
      ['Journey Cost', 'PKR 1,050'],
    ],
    actions: [
      ['Review Ride Requests', 'DriverRideRequests'],
      ['Cancel This Ride', 'DriverCancelRideConfirm'],
    ],
  },
  DriverNavigationDrawer: {
    title: 'Driver Menu',
    subtitle: 'Manage your driving activities.',
    rows: [
      ['Driver Mode', 'Rawalpindi → Islamabad'],
      ['Upcoming Ride', 'Your planned route'],
      ['Quick Actions', 'Offer a Ride · My Rides'],
      ['Safety', 'Emergency features'],
    ],
    actions: [
      ['Offer a Ride', 'DriverHome'],
      ['My Rides', 'DriverMyRides'],
      ['Profile', 'DriverProfile'],
      ['My Vehicles', 'DriverMyVehicles'],
      ['Notifications', 'DriverRideRequests'],
    ],
  },
  DriverSwitchModeBlocked: {
    title: "Can't switch modes right now",
    subtitle: 'Finish your active ride before switching.',
    rows: [
      ['ACTIVE DRIVER RIDE', 'Ride in progress'],
      ['Next Stop', 'Continue your current journey'],
    ],
    actions: [
      ['Return to Active Ride', 'DriverActiveRide'],
      ['Stay in Driver Mode', 'DriverHome'],
    ],
  },
  DriverProfile: {
    title: 'Profile',
    subtitle: 'Ahmed Khan · Driver Mode',
    rows: [
      ['Driver Eligibility', 'UNDER REVIEW'],
      ['Personal Information', 'Full legal name and gender'],
      ['Contact Information', 'Phone and emergency contacts'],
      ['Driver Verification', 'Identity and document review'],
      ['Vehicle Details', 'Registered vehicles'],
      ['Activity & Ratings', 'Your completed journeys'],
    ],
    actions: [
      ['Verification Status', 'DriverVerificationStatus'],
      ['My Vehicles', 'DriverMyVehicles'],
      ['Documents & Licenses', 'DriverDocuments'],
      ['Driving Preferences', 'DriverPreferences'],
      ['Activity & Ratings', 'DriverActivityRatings'],
    ],
  },
  DriverVerificationStatus: {
    title: 'Driver Verification',
    subtitle: 'Current publishing eligibility.',
    rows: [
      ['IDENTITY VERIFICATION', 'Under Review'],
      ['DOCUMENT REVIEW', 'In Progress'],
      ['VEHICLE VERIFICATION', 'Pending'],
      ['PUBLISHING', 'Unavailable until approval'],
    ],
    actions: [
      ['Review Required Documents', 'DriverDocuments'],
      ['Back to Profile', 'DriverProfile'],
    ],
  },
  DriverMyVehicles: {
    title: 'My Vehicles',
    subtitle: 'Manage registered vehicles.',
    rows: [
      ['Toyota Corolla', '2020 · White · Car'],
      ['Registration', 'ABC-123'],
      ['Passenger Capacity', '4'],
      ['Verification', 'Under Review'],
    ],
    actions: [
      ['View Vehicle Details', 'DriverVehicleDetails'],
      ['Add Vehicle', 'DriverAddVehicle'],
    ],
  },
  DriverVehicleDetails: {
    title: 'Vehicle Details',
    subtitle: 'Toyota Corolla · Registered vehicle',
    rows: [
      ['MAKE', 'Toyota'],
      ['MODEL', 'Corolla'],
      ['YEAR', '2020'],
      ['COLOR', 'White'],
      ['REGISTRATION', 'ABC-123'],
      ['PASSENGER CAPACITY', '4'],
      ['Verification', 'Under Review'],
    ],
    actions: [
      ['Vehicle Photos', 'DriverVehiclePhotos'],
      ['Registration Documents', 'DriverDocuments'],
      ['Edit Vehicle', 'DriverEditVehicle'],
    ],
  },
  DriverAddVehicle: {
    title: 'Add Vehicle',
    subtitle: 'Save vehicle details before verification.',
    fields: [
      'Make',
      'Model',
      'Year',
      'Registration number',
      'Color',
      'Passenger capacity',
    ],
    actions: [
      ['Capture Vehicle Photos', 'DriverVehiclePhotos'],
      ['Upload Registration', 'DriverDocumentUpload'],
    ],
    save: 'Submit Vehicle for Review',
  },
  DriverEditVehicle: {
    title: 'Edit Vehicle',
    subtitle: 'Verification-sensitive changes require review.',
    fields: [
      'Make',
      'Model',
      'Year',
      'Registration number',
      'Color',
      'Passenger capacity',
    ],
    actions: [
      ['Update Vehicle Images', 'DriverVehiclePhotos'],
      ['Update Registration', 'DriverDocumentUpload'],
    ],
    save: 'Save Vehicle Changes',
  },
  DriverDocuments: {
    title: 'Documents & Licenses',
    subtitle: 'Review document status and expiry.',
    rows: [
      ['CNIC FRONT', 'Under Review'],
      ['CNIC BACK', 'Under Review'],
      ['DRIVER PHOTOGRAPH', 'Under Review'],
      ['LICENCE NUMBER', '••••••2345'],
      ['LICENCE STATUS', 'Under Review'],
      ['VEHICLE DOCUMENTS', 'Under Review'],
    ],
    actions: [
      ['Document Details', 'DriverDocumentDetails'],
      ['Replace Document', 'DriverDocumentUpload'],
    ],
  },
  DriverDocumentDetails: {
    title: 'Document Details',
    subtitle: 'Selected document · CNIC Front',
    rows: [
      ['DOCUMENT', 'CNIC Front'],
      ['STATUS', 'UNDER REVIEW'],
      ['DATE SUBMITTED', 'Not available'],
      ['EXPIRY', 'Not applicable'],
    ],
    actions: [
      ['View Uploaded Document', 'DriverDocumentPreview'],
      ['Upload / Replace Document', 'DriverDocumentUpload'],
    ],
  },
  DriverDocumentUpload: {
    title: 'Upload Document',
    subtitle: 'Replacement requires authorized review.',
    rows: [
      ['DOCUMENT', 'CNIC Front'],
      ['STATUS', 'Action Required'],
      ['PHOTO', 'Capture or select a clear image'],
      ['APPROVAL', 'A new upload does not mean approval'],
    ],
    actions: [
      ['Document Details', 'DriverDocumentDetails'],
    ],
    save: 'Choose Photo to Continue',
  },
  DriverDocumentPreview: {
    title: 'Document Preview',
    subtitle: 'Sensitive images require authorization.',
    rows: [
      ['Document', 'CNIC Front'],
      ['Status', 'Under Review'],
      ['Privacy', 'Protected document preview'],
    ],
    actions: [
      ['Back to Document Details', 'DriverDocumentDetails'],
    ],
  },
  DriverVehiclePhotos: {
    title: 'Vehicle Photos',
    subtitle: 'Photo review does not mean approval.',
    rows: [
      ['Front view', 'Not uploaded'],
      ['Rear view', 'Not uploaded'],
      ['Side view', 'Not uploaded'],
      ['Interior view', 'Not uploaded'],
    ],
    actions: [
      ['Back to Vehicle Details', 'DriverVehicleDetails'],
    ],
    save: 'Save Photos',
  },
  DriverPreferences: {
    title: 'Driving Preferences',
    subtitle: 'Manage optional driving preferences.',
    rows: [
      ['Detour tolerance', 'Not configured'],
      ['Luggage allowance', 'Small bags allowed'],
      ['Conversation', 'No preference'],
    ],
    actions: [
      ['Edit Preferences', 'DriverEditPreferences'],
    ],
  },
  DriverEditPreferences: {
    title: 'Edit Driving Preferences',
    subtitle: 'Optional settings · edit any time.',
    rows: [
      ['Detour tolerance', 'Up to 3 km'],
      ['Luggage allowance', 'Small bags allowed'],
      ['Conversation', 'No preference'],
    ],
    save: 'Save Preferences',
  },
  DriverActivityRatings: {
    title: 'Driver Activity & Ratings',
    subtitle: 'Completed journeys and rider feedback.',
    rows: [
      ['DRIVER RATING', 'Not rated yet'],
      ['COMPLETED RIDES', 'See your history'],
      ['RIDER REVIEWS', 'No reviews yet'],
    ],
    actions: [
      ['View Ride History', 'DriverRideHistory'],
    ],
  },
  DriverRideHistory: {
    title: 'Ride History',
    subtitle: 'Your previous driving journeys.',
    rows: [
      ['Completed Rides', 'Previous successful journeys'],
      ['Cancelled Rides', 'Previous cancellations'],
      ['Journey Details', 'Routes, fares and status'],
    ],
    actions: [
      ['My Rides', 'DriverMyRides'],
      ['Back to Profile', 'DriverProfile'],
    ],
  },
  DriverCancelRideConfirm: {
    title: 'Cancel Ride',
    subtitle: 'Please confirm before cancelling.',
    rows: [
      ['Ride', 'Your published journey'],
      ['Notice', 'Accepted riders must be informed'],
      ['Status', 'Cancellation is irreversible'],
    ],
    cancelAction: true,
  },
};

function MenuScreen({ navigation, pageKey }) {
  const page = PAGES[pageKey];
  const { ride, patch } = useDriverRide();
  const [fields, setFields] = useState({});

  if (!page) return null;

  function navigate(route) {
    navigation.navigate(route);
  }

  function save() {
    if (pageKey === 'DriverAddVehicle' ||
        pageKey === 'DriverEditVehicle') {
      const required = page.fields || [];
      if (required.some(field => !String(fields[field] || '').trim())) {
        Alert.alert('Required', 'Complete all vehicle fields.');
        return;
      }
      if (!/^\d{4}$/.test(fields.Year) ||
          Number(fields.Year) < 1900 ||
          Number(fields.Year) > new Date().getFullYear() + 1 ||
          !/^[1-9]\d*$/.test(fields['Passenger capacity'])) {
        Alert.alert('Invalid Vehicle', 'Check the vehicle year and capacity.');
        return;
      }
      // Demo-only local vehicle, NOT backend verification.
      patch({
        vehicle: {
          id: 'draft-vehicle',
          name: `${fields.Make} ${fields.Model}`,
          reg: fields['Registration number'],
          year: Number(fields.Year),
          capacity: Number(fields['Passenger capacity']),
        },
      });
    }

    Alert.alert(
      'Frontend Demo',
      `${page.save} is not connected to the backend. This does not approve documents or publish a ride.`,
      [{
        text: 'OK',
        onPress: () => {
          if (pageKey === 'DriverAddVehicle' ||
              pageKey === 'DriverEditVehicle') {
            navigation.navigate('DriverMyVehicles');
          }
        },
      }]
    );
  }

  function cancelRide() {
    Alert.alert(
      'Cancel Ride?',
      'This will end the locally simulated published ride.',
      [
        { text: 'Keep Ride', style: 'cancel' },
        {
          text: 'Cancel Demo Ride',
          style: 'destructive',
          onPress: () => {
            patch({ published: false });
            navigation.replace('DriverRideCancelled');
          },
        },
      ]
    );
  }

  function getValue(label, fallback) {
    if (pageKey === 'DriverPublishedRideDetails') {
      if (label === 'Route') {
        return `${ride.pickup?.name || 'Rawalpindi'} → ${ride.destination?.name || 'Islamabad'}`;
      }
      if (label === 'Vehicle') return ride.vehicle?.name || fallback;
      if (label === 'Seats') return `${ride.selectedSeats.length} available`;
      if (label === 'Journey Cost') return `PKR ${ride.cost || 0}`;
      if (label === 'Riders') return `${ride.accepted.length} accepted`;
    }
    if (pageKey === 'DriverRideHistory' && label === 'Completed Rides') {
      return ride.journeyStatus === 'completed'
        ? '1 completed demo ride'
        : 'No completed rides yet';
    }
    if (pageKey === 'DriverActivityRatings' &&
        label === 'COMPLETED RIDES') {
      return ride.journeyStatus === 'completed' ? '1 (demo)' : '0';
    }
    return fallback;
  }

  return (
    <SafeAreaView style={common.page} edges={['top', 'bottom']}>
      <DriverHeader navigation={navigation} />
      <Heading title={page.title} subtitle={page.subtitle} />

      <ScrollView
        contentContainerStyle={common.content}
        keyboardShouldPersistTaps="handled"
      >
        {pageKey === 'DriverMyRides' && (
          <Card>
            <Text style={s.title}>Current Ride</Text>
            <Text style={common.muted}>
              {ride.published ? 'Published / Active' : 'No active published ride'}
            </Text>
            <Text style={common.text}>
              {ride.pickup?.name || 'Rawalpindi'}
              {' → '}
              {ride.destination?.name || 'Islamabad'}
            </Text>
          </Card>
        )}

        {pageKey === 'DriverPublishedRideDetails' && (
          <DriverMap
            pickup={ride.pickup}
            destination={ride.destination}
            stopovers={ride.stopovers}
            height={225}
          />
        )}

        {page.rows && (
          <Card>
            {page.rows.map(([label, value], index) => (
              <InfoRow
                key={`${label}-${index}`}
                label={label}
                value={getValue(label, value)}
              />
            ))}
          </Card>
        )}

        {page.fields && (
          <Card>
            {page.fields.map(field => (
              <View key={field} style={s.formField}>
                <Text style={s.label}>{field} *</Text>
                <TextInput
                  value={fields[field] || ''}
                  onChangeText={value =>
                    setFields(old => ({ ...old, [field]: value }))
                  }
                  style={s.input}
                  placeholder={`Enter ${field.toLowerCase()}`}
                  placeholderTextColor="#999"
                  keyboardType={
                    field === 'Year' || field === 'Passenger capacity'
                      ? 'number-pad'
                      : 'default'
                  }
                />
              </View>
            ))}
          </Card>
        )}

        {pageKey === 'DriverProfile' && (
          <Text style={common.muted}>
            Verification remains Pending until your real backend
            approves the driver and vehicle documents.
          </Text>
        )}

        {page.actions?.map(([label, route]) => (
          <PrimaryButton
            key={label}
            label={label}
            secondary
            onPress={() => navigate(route)}
          />
        ))}

        {!!page.save && (
          <PrimaryButton
            label={page.save}
            onPress={save}
          />
        )}

        {!!page.cancelAction && (
          <PrimaryButton
            label="Confirm Ride Cancellation"
            onPress={cancelRide}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function makeScreen(key) {
  return function GeneratedDriverScreen({ navigation }) {
    return <MenuScreen navigation={navigation} pageKey={key} />;
  };
}

export const DriverMyRidesScreen =
  makeScreen('DriverMyRides');
export const DriverPublishedRideDetailsScreen =
  makeScreen('DriverPublishedRideDetails');
export const DriverNavigationDrawerScreen =
  makeScreen('DriverNavigationDrawer');
export const DriverSwitchModeBlockedScreen =
  makeScreen('DriverSwitchModeBlocked');
export const DriverProfileScreen =
  makeScreen('DriverProfile');
export const DriverVerificationStatusScreen =
  makeScreen('DriverVerificationStatus');
export const DriverMyVehiclesScreen =
  makeScreen('DriverMyVehicles');
export const DriverVehicleDetailsScreen =
  makeScreen('DriverVehicleDetails');
export const DriverAddVehicleScreen =
  makeScreen('DriverAddVehicle');
export const DriverEditVehicleScreen =
  makeScreen('DriverEditVehicle');
export const DriverDocumentsScreen =
  makeScreen('DriverDocuments');
export const DriverDocumentDetailsScreen =
  makeScreen('DriverDocumentDetails');
export const DriverDocumentUploadScreen =
  makeScreen('DriverDocumentUpload');
export const DriverDocumentPreviewScreen =
  makeScreen('DriverDocumentPreview');
export const DriverVehiclePhotosScreen =
  makeScreen('DriverVehiclePhotos');
export const DriverPreferencesScreen =
  makeScreen('DriverPreferences');
export const DriverEditPreferencesScreen =
  makeScreen('DriverEditPreferences');
export const DriverActivityRatingsScreen =
  makeScreen('DriverActivityRatings');
export const DriverRideHistoryScreen =
  makeScreen('DriverRideHistory');
export const DriverCancelRideConfirmScreen =
  makeScreen('DriverCancelRideConfirm');

const s = StyleSheet.create({
  title: {
    color: C.dark,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
  },
  formField: {
    marginBottom: 14,
  },
  label: {
    color: C.grey,
    fontSize: 12,
    marginBottom: 8,
  },
  input: {
    height: 49,
    backgroundColor: C.white,
    color: C.dark,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 13,
  },
});
