
import React from 'react';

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
  DriverVerificationProvider,
} from './context/DriverVerificationContext';

import {
  DriverProfileProvider,
} from './screens/DriverProfileScreens';

// Authentication screens

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import CreateAccountScreen from './screens/CreateAccountScreen';
import SignUpScreen from './screens/SignUpScreen';
import CreatePasswordScreen from './screens/CreatePasswordScreen';
import ProfileSetupScreen from './screens/ProfileSetupScreen';
import ChooseModeScreen from './screens/ChooseModeScreen';
import DriverVerificationScreen from './screens/DriverVerificationScreen';

// Driver Home and Ride Creation

import DriverHomeScreen from './screens/DriverHomeScreen';
import DriverOfferGateScreen from './screens/DriverOfferGateScreen';
import DriverRouteStopoversScreen from './screens/DriverRouteStopoversScreen';
import DriverVehicleSeatsScreen from './screens/DriverVehicleSeatsScreen';
import DriverRideDetailsScreen from './screens/DriverRideDetailsScreen';
import DriverReviewPublishScreen from './screens/DriverReviewPublishScreen';
import DriverPublishedWaitingScreen from './screens/DriverPublishedWaitingScreen';
import DriverRideRequestsScreen from './screens/DriverRideRequestsScreen';
import DriverAcceptedRidersScreen from './screens/DriverAcceptedRidersScreen';

// Driver Journey screens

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

// Existing Driver Management screens

import {
  DriverMyRidesScreen,
  DriverPublishedRideDetailsScreen,
  DriverSwitchModeBlockedScreen,
  DriverCancelRideConfirmScreen,
} from './screens/DriverMoreScreens';

// Driver Profile and Management screens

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

// Driver Navigation Drawer

import DriverNavigationDrawerScreen from
  './screens/DriverNavigationDrawerScreen';

// Driver Group Invitation

import DriverInviteParticipantsScreen from
  './screens/DriverInviteParticipantsScreen';

import {RiderProvider} from './context/RiderContext';
import {
  RiderHomeScreen,
  RiderNavigationDrawerScreen,
  RiderFindingARideScreen,
  RiderMatchingRidesScreen,
  RiderNoMatchingRidesScreen,
  RiderRideDetailsScreen,
  RiderSeatSelectionScreen,
  RiderScheduleRideScreen,
  RiderConfirmJoinRequestScreen,
  RiderRequestPendingScreen,
  RiderWaitingForDriverScreen,
  RiderDriverApproachingScreen,
  RiderDriverArrivedAtPickupScreen,
  RiderVehicleVerificationScreen,
  RiderRiderOnboardScreen,
  RiderActiveRideScreen,
  RiderApproachingDropOffScreen,
  RiderArrivedAtDropOffScreen,
  RiderDroppedOffScreen,
  RiderTripSummaryRateDriverScreen,
  RiderRequestDeclinedScreen,
  RiderRequestExpiredScreen,
  RiderRiderCancelledScreen,
  RiderDriverCancelledScreen,
  RiderPickupMissedScreen,
  RiderPenaltyDetailsScreen,
  RiderSwitchModeBlockedScreen,
  RiderProfileScreen,
  RiderMyRidesScreen,
  RiderHistoricalRideDetailsScreen,
  RiderSavedRoutesScreen,
  RiderSaveRouteScreen,
  RiderEditSavedRouteScreen,
} from './screens/rider';

import { riderAccountRoutes } from './screens/rider/RiderAccountRoutes';

import { CommonProvider } from './context/CommonContext';
import { commonRoutes } from './screens/common/CommonRoutes';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <DriverRideProvider>
      <DriverVerificationProvider>
        <DriverProfileProvider>
          <RiderProvider>
          <CommonProvider><NavigationContainer>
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

              {/* AUTHENTICATION */}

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

              {/* VERIFICATION */}

              <Stack.Screen
                name="DriverVerification"
                component={DriverVerificationScreen}
              />

              <Stack.Screen
                name="DriverOfferGate"
                component={DriverOfferGateScreen}
              />

              {/* DRIVER HOME */}

              <Stack.Screen
                name="DriverHome"
                component={DriverHomeScreen}
              />

              <Stack.Screen
                name="DriverNavigationDrawer"
                component={DriverNavigationDrawerScreen}
                options={{
                  animation: 'fade',
                }}
              />

              {/* RIDE CREATION */}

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

              {/* RIDE REQUESTS */}

              <Stack.Screen
                name="DriverRideRequests"
                component={DriverRideRequestsScreen}
              />

              <Stack.Screen
                name="DriverAcceptedRiders"
                component={DriverAcceptedRidersScreen}
              />

              {/* PICKUP */}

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

              {/* ACTIVE RIDE */}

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

              {/* RIDE EXCEPTIONS */}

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

              {/* MY RIDES */}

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

              {/* PROFILE */}

              <Stack.Screen
                name="DriverProfile"
                component={DriverProfileScreen}
              />

              <Stack.Screen
                name="DriverVerificationStatus"
                component={DriverVerificationStatusScreen}
              />

              {/* DOCUMENTS */}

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

              {/* VEHICLES */}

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

              {/* PREFERENCES */}

              <Stack.Screen
                name="DriverPreferences"
                component={DriverPreferencesScreen}
              />

              <Stack.Screen
                name="DriverEditPreferences"
                component={DriverEditPreferencesScreen}
              />

              {/* ACTIVITY & HISTORY */}

              <Stack.Screen
                name="DriverActivityRatings"
                component={DriverActivityRatingsScreen}
              />

              <Stack.Screen
                name="DriverRideHistory"
                component={DriverRideHistoryScreen}
              />

              {/* INVITATIONS */}

              <Stack.Screen
                name="DriverInviteParticipants"
                component={DriverInviteParticipantsScreen}
              />

              {/* RIDER FIGMA SCREENS */}
              <Stack.Screen name="RiderHome" component={RiderHomeScreen} />
              <Stack.Screen name="RiderNavigationDrawer" component={RiderNavigationDrawerScreen} />
              <Stack.Screen name="RiderFindingARide" component={RiderFindingARideScreen} />
              <Stack.Screen name="RiderMatchingRides" component={RiderMatchingRidesScreen} />
              <Stack.Screen name="RiderNoMatchingRides" component={RiderNoMatchingRidesScreen} />
              <Stack.Screen name="RiderRideDetails" component={RiderRideDetailsScreen} />
              <Stack.Screen name="RiderSeatSelection" component={RiderSeatSelectionScreen} />
              <Stack.Screen name="RiderScheduleRide" component={RiderScheduleRideScreen} />
              <Stack.Screen name="RiderConfirmJoinRequest" component={RiderConfirmJoinRequestScreen} />
              <Stack.Screen name="RiderRequestPending" component={RiderRequestPendingScreen} />
              <Stack.Screen name="RiderWaitingForDriver" component={RiderWaitingForDriverScreen} />
              <Stack.Screen name="RiderDriverApproaching" component={RiderDriverApproachingScreen} />
              <Stack.Screen name="RiderDriverArrivedAtPickup" component={RiderDriverArrivedAtPickupScreen} />
              <Stack.Screen name="RiderVehicleVerification" component={RiderVehicleVerificationScreen} />
              <Stack.Screen name="RiderRiderOnboard" component={RiderRiderOnboardScreen} />
              <Stack.Screen name="RiderActiveRide" component={RiderActiveRideScreen} />
              <Stack.Screen name="RiderApproachingDropOff" component={RiderApproachingDropOffScreen} />
              <Stack.Screen name="RiderArrivedAtDropOff" component={RiderArrivedAtDropOffScreen} />
              <Stack.Screen name="RiderDroppedOff" component={RiderDroppedOffScreen} />
              <Stack.Screen name="RiderTripSummaryRateDriver" component={RiderTripSummaryRateDriverScreen} />
              <Stack.Screen name="RiderRequestDeclined" component={RiderRequestDeclinedScreen} />
              <Stack.Screen name="RiderRequestExpired" component={RiderRequestExpiredScreen} />
              <Stack.Screen name="RiderRiderCancelled" component={RiderRiderCancelledScreen} />
              <Stack.Screen name="RiderDriverCancelled" component={RiderDriverCancelledScreen} />
              <Stack.Screen name="RiderPickupMissed" component={RiderPickupMissedScreen} />
              <Stack.Screen name="RiderPenaltyDetails" component={RiderPenaltyDetailsScreen} />
              <Stack.Screen name="RiderSwitchModeBlocked" component={RiderSwitchModeBlockedScreen} />
              <Stack.Screen name="RiderProfile" component={RiderProfileScreen} />
              <Stack.Screen name="RiderMyRides" component={RiderMyRidesScreen} />
              <Stack.Screen name="RiderHistoricalRideDetails" component={RiderHistoricalRideDetailsScreen} />
              <Stack.Screen name="RiderSavedRoutes" component={RiderSavedRoutesScreen} />
              <Stack.Screen name="RiderSaveRoute" component={RiderSaveRouteScreen} />
              <Stack.Screen name="RiderEditSavedRoute" component={RiderEditSavedRouteScreen} />
              {/* Rider profile and account management */}
              {riderAccountRoutes.map(([name, component]) => (
                <Stack.Screen key={name} name={name} component={component} />
              ))}

            {commonRoutes.map(([name, component]) => (
    <Stack.Screen
        key={name}
        name={name}
        component={component}
    />
))}
</Stack.Navigator>
          </NavigationContainer></CommonProvider>
          </RiderProvider>
        </DriverProfileProvider>
      </DriverVerificationProvider>
    </DriverRideProvider>
  );
}
