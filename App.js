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

// Existing HumRah Screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import CreateAccountScreen from './screens/CreateAccountScreen';
import SignUpScreen from './screens/SignUpScreen';
import CreatePasswordScreen from './screens/CreatePasswordScreen';
import ProfileSetupScreen from './screens/ProfileSetupScreen';
import ChooseModeScreen from './screens/ChooseModeScreen';
import DriverVerificationScreen from './screens/DriverVerificationScreen';

// New Driver Side Screens
import DriverHomeScreen from './screens/DriverHomeScreen';

import DriverRouteStopoversScreen from
  './screens/DriverRouteStopoversScreen';

import DriverVehicleSeatsScreen from
  './screens/DriverVehicleSeatsScreen';

import DriverRideDetailsScreen from
  './screens/DriverRideDetailsScreen';

import DriverReviewPublishScreen from
  './screens/DriverReviewPublishScreen';

import DriverPublishedWaitingScreen from
  './screens/DriverPublishedWaitingScreen';

import DriverRideRequestsScreen from
  './screens/DriverRideRequestsScreen';

import DriverAcceptedRidersScreen from
  './screens/DriverAcceptedRidersScreen';

const Stack = createNativeStackNavigator();

// Temporary Rider Home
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
            'The Rider Home screen will be integrated separately.'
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
          {/* Authentication Screens */}

          <Stack.Screen name="Splash">
            {({ navigation }) => (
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

          {/* Driver Verification */}

          <Stack.Screen
            name="DriverVerification"
            component={DriverVerificationScreen}
          />

          {/* Driver Home */}

          <Stack.Screen
            name="DriverHome"
            component={DriverHomeScreen}
          />

          {/* Driver Route & Stopovers */}

          <Stack.Screen
            name="DriverRouteStopovers"
            component={DriverRouteStopoversScreen}
          />

          {/* Driver Vehicle & Seats */}

          <Stack.Screen
            name="DriverVehicleSeats"
            component={DriverVehicleSeatsScreen}
          />

          {/* Driver Ride Details */}

          <Stack.Screen
            name="DriverRideDetails"
            component={DriverRideDetailsScreen}
          />

          {/* Driver Review & Publish */}

          <Stack.Screen
            name="DriverReviewPublish"
            component={DriverReviewPublishScreen}
          />

          {/* Ride Published / Waiting */}

          <Stack.Screen
            name="DriverPublishedWaiting"
            component={DriverPublishedWaitingScreen}
          />

          {/* Driver Ride Requests */}

          <Stack.Screen
            name="DriverRideRequests"
            component={DriverRideRequestsScreen}
          />

          {/* Accepted Riders / Pre-Pickup */}

          <Stack.Screen
            name="DriverAcceptedRiders"
            component={DriverAcceptedRidersScreen}
          />

          {/* Rider Home */}

          <Stack.Screen
            name="RiderHome"
            component={RiderHomeScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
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
    color: 'white',
    textAlign: 'center',
    fontWeight: '800',
  },
});