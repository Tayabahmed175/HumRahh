
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  DriverRideProvider,
} from './context/DriverRideContext';

import {
  DriverProfileProvider,
} from './screens/DriverProfileScreens';

// Authentication

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import CreateAccountScreen from './screens/CreateAccountScreen';
import SignUpScreen from './screens/SignUpScreen';
import CreatePasswordScreen from './screens/CreatePasswordScreen';
import ProfileSetupScreen from './screens/ProfileSetupScreen';
import ChooseModeScreen from './screens/ChooseModeScreen';
import DriverVerificationScreen from './screens/DriverVerificationScreen';

// Driver ride creation

import DriverHomeScreen from './screens/DriverHomeScreen';
import DriverRouteStopoversScreen from './screens/DriverRouteStopoversScreen';
import DriverVehicleSeatsScreen from './screens/DriverVehicleSeatsScreen';
import DriverRideDetailsScreen from './screens/DriverRideDetailsScreen';
import DriverReviewPublishScreen from './screens/DriverReviewPublishScreen';
import DriverPublishedWaitingScreen from './screens/DriverPublishedWaitingScreen';
import DriverRideRequestsScreen from './screens/DriverRideRequestsScreen';
import DriverAcceptedRidersScreen from './screens/DriverAcceptedRidersScreen';

// Driver journey

import {
  DriverNavigatePickupScreen,
  DriverPickupWaitingScreen,
  DriverRiderOnboardScreen,
  DriverActiveRideScreen,
  DriverArrivedDropoffScreen,
  DriverDropoffSummaryScreen,
  DriverFinalDestinationScreen,
  DriverRideCompletedScreen,
  DriverRiderNoShowScreen,
  DriverRiderCancelledScreen,
  DriverRideCancelledScreen,
} from './screens/DriverJourneyScreens';

// Existing Driver screens

import {
  DriverMyRidesScreen,
  DriverPublishedRideDetailsScreen,
  DriverSwitchModeBlockedScreen,
  DriverCancelRideConfirmScreen,
} from './screens/DriverMoreScreens';

// New Profile & Management screens

import {
  DriverProfileScreen,
  DriverVerificationStatusScreen,
  DriverDocumentsScreen,
  DriverDocumentDetailsScreen,
  DriverDocumentUploadScreen,
  DriverDocumentPreviewScreen,
  DriverMyVehiclesScreen,
  DriverVehicleDetailsScreen,
  DriverAddVehicleScreen,
  DriverEditVehicleScreen,
  DriverVehiclePhotosScreen,
  DriverPreferencesScreen,
  DriverEditPreferencesScreen,
  DriverActivityRatingsScreen,
  DriverRideHistoryScreen,
} from './screens/DriverProfileScreens';

import DriverNavigationDrawerScreen from
  './screens/DriverNavigationDrawerScreen';

import DriverInviteParticipantsScreen from
  './screens/DriverInviteParticipantsScreen';

const Stack = createNativeStackNavigator();

function RiderHomeScreen() {
  return (
    <View style={styles.rider}>
      <Text style={styles.title}>
        Welcome to HumRah
      </Text>

      <Text style={styles.subtitle}>
        Different people. One shared journey.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Rider Home',
            'Rider Home will be integrated separately.'
          )
        }
      >
        <Text style={styles.buttonText}>
          Find a Ride
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <DriverRideProvider>
      <DriverProfileProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              contentStyle: {
                backgroundColor: '#F8F6F2',
              },
            }}
          >
            <Stack.Screen name="Splash">
              {({navigation}) => (
                <SplashScreen
                  onFinish={() =>
                    navigation.replace('Login')
                  }
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Login"
              component={LoginScreen}
            />

            <Stack.Screen
              name="CreateAccount"
              component={CreateAccountScreen}
            />

            <Stack.Screen
              name="SignUpEmail"
              component={SignUpScreen}
            />

            <Stack.Screen
              name="SignUpPhone"
              component={SignUpScreen}
            />

            <Stack.Screen
              name="CreatePassword"
              component={CreatePasswordScreen}
            />

            <Stack.Screen
              name="ProfileSetup"
              component={ProfileSetupScreen}
            />

            <Stack.Screen
              name="ChooseMode"
              component={ChooseModeScreen}
            />

            <Stack.Screen
              name="DriverVerification"
              component={DriverVerificationScreen}
            />

            <Stack.Screen
              name="DriverHome"
              component={DriverHomeScreen}
            />

            <Stack.Screen
              name="DriverNavigationDrawer"
              component={DriverNavigationDrawerScreen}
              options={{animation: 'fade'}}
            />

            <Stack.Screen
              name="DriverRouteStopovers"
              component={DriverRouteStopoversScreen}
            />

            <Stack.Screen
              name="DriverVehicleSeats"
              component={DriverVehicleSeatsScreen}
            />

            <Stack.Screen
              name="DriverRideDetails"
              component={DriverRideDetailsScreen}
            />

            <Stack.Screen
              name="DriverReviewPublish"
              component={DriverReviewPublishScreen}
            />

            <Stack.Screen
              name="DriverPublishedWaiting"
              component={DriverPublishedWaitingScreen}
            />

            <Stack.Screen
              name="DriverRideRequests"
              component={DriverRideRequestsScreen}
            />

            <Stack.Screen
              name="DriverAcceptedRiders"
              component={DriverAcceptedRidersScreen}
            />

            <Stack.Screen
              name="DriverNavigatePickup"
              component={DriverNavigatePickupScreen}
            />

            <Stack.Screen
              name="DriverPickupWaiting"
              component={DriverPickupWaitingScreen}
            />

            <Stack.Screen
              name="DriverRiderOnboard"
              component={DriverRiderOnboardScreen}
            />

            <Stack.Screen
              name="DriverActiveRide"
              component={DriverActiveRideScreen}
            />

            <Stack.Screen
              name="DriverArrivedDropoff"
              component={DriverArrivedDropoffScreen}
            />

            <Stack.Screen
              name="DriverDropoffSummary"
              component={DriverDropoffSummaryScreen}
            />

            <Stack.Screen
              name="DriverFinalDestination"
              component={DriverFinalDestinationScreen}
            />

            <Stack.Screen
              name="DriverRideCompleted"
              component={DriverRideCompletedScreen}
            />

            <Stack.Screen
              name="DriverRiderNoShow"
              component={DriverRiderNoShowScreen}
            />

            <Stack.Screen
              name="DriverRiderCancelled"
              component={DriverRiderCancelledScreen}
            />

            <Stack.Screen
              name="DriverRideCancelled"
              component={DriverRideCancelledScreen}
            />

            <Stack.Screen
              name="DriverMyRides"
              component={DriverMyRidesScreen}
            />

            <Stack.Screen
              name="DriverPublishedRideDetails"
              component={DriverPublishedRideDetailsScreen}
            />

            <Stack.Screen
              name="DriverCancelRideConfirm"
              component={DriverCancelRideConfirmScreen}
            />

            <Stack.Screen
              name="DriverSwitchModeBlocked"
              component={DriverSwitchModeBlockedScreen}
            />

            <Stack.Screen
              name="DriverProfile"
              component={DriverProfileScreen}
            />

            <Stack.Screen
              name="DriverVerificationStatus"
              component={DriverVerificationStatusScreen}
            />

            <Stack.Screen
              name="DriverDocuments"
              component={DriverDocumentsScreen}
            />

            <Stack.Screen
              name="DriverDocumentDetails"
              component={DriverDocumentDetailsScreen}
            />

            <Stack.Screen
              name="DriverDocumentUpload"
              component={DriverDocumentUploadScreen}
            />

            <Stack.Screen
              name="DriverDocumentPreview"
              component={DriverDocumentPreviewScreen}
            />

            <Stack.Screen
              name="DriverMyVehicles"
              component={DriverMyVehiclesScreen}
            />

            <Stack.Screen
              name="DriverVehicleDetails"
              component={DriverVehicleDetailsScreen}
            />

            <Stack.Screen
              name="DriverAddVehicle"
              component={DriverAddVehicleScreen}
            />

            <Stack.Screen
              name="DriverEditVehicle"
              component={DriverEditVehicleScreen}
            />

            <Stack.Screen
              name="DriverVehiclePhotos"
              component={DriverVehiclePhotosScreen}
            />

            <Stack.Screen
              name="DriverPreferences"
              component={DriverPreferencesScreen}
            />

            <Stack.Screen
              name="DriverEditPreferences"
              component={DriverEditPreferencesScreen}
            />

            <Stack.Screen
              name="DriverActivityRatings"
              component={DriverActivityRatingsScreen}
            />

            <Stack.Screen
              name="DriverRideHistory"
              component={DriverRideHistoryScreen}
            />

            <Stack.Screen
              name="DriverInviteParticipants"
              component={DriverInviteParticipantsScreen}
            />

            <Stack.Screen
              name="RiderHome"
              component={RiderHomeScreen}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </DriverProfileProvider>
    </DriverRideProvider>
  );
}

const styles = StyleSheet.create({
  rider: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F6F2',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#E86A2A',
  },
  subtitle: {
    color: '#6E6C68',
    marginTop: 12,
    textAlign: 'center',
  },
  button: {
    marginTop: 28,
    width: '100%',
    padding: 18,
    backgroundColor: '#E86A2A',
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '800',
  },
});
