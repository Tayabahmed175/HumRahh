
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

// Import all your existing HumRah screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import CreateAccountScreen from './screens/CreateAccountScreen';
import SignUpScreen from './screens/SignUpScreen';
import CreatePasswordScreen from './screens/CreatePasswordScreen';
import ProfileSetupScreen from './screens/ProfileSetupScreen';
import ChooseModeScreen from './screens/ChooseModeScreen';
import DriverVerificationScreen from './screens/DriverVerificationScreen';

const Stack = createNativeStackNavigator();

// Temporary Rider Home Screen
// Replace with your actual Rider Home later.
function RiderHomeScreen() {
  return (
    <View style={styles.riderContainer}>
      <Text style={styles.riderHeading}>
        Welcome to HumRah
      </Text>

      <Text style={styles.riderSubtitle}>
        Rider Home Screen
      </Text>
    </View>
  );
}

function App() {
  return (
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
        {/* 1. Splash Screen */}
        <Stack.Screen name="Splash">
          {({ navigation }) => (
            <SplashScreen
              onFinish={() => {
                navigation.replace('Login');
              }}
            />
          )}
        </Stack.Screen>

        {/* 2. Login Screen */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        {/* 3. Create Account */}
        <Stack.Screen
          name="CreateAccount"
          component={CreateAccountScreen}
        />

        {/* 4. Sign Up with Email */}
        <Stack.Screen
          name="SignUpEmail"
          component={SignUpScreen}
        />

        {/* 5. Sign Up with Phone */}
        <Stack.Screen
          name="SignUpPhone"
          component={SignUpScreen}
        />

        {/* 6. Create Password */}
        <Stack.Screen
          name="CreatePassword"
          component={CreatePasswordScreen}
        />

        {/* 7. Profile Setup */}
        <Stack.Screen
          name="ProfileSetup"
          component={ProfileSetupScreen}
        />

        {/* 8. Choose Mode */}
        <Stack.Screen
          name="ChooseMode"
          component={ChooseModeScreen}
        />

        {/* 9. Driver Verification */}
        <Stack.Screen
          name="DriverVerification"
          component={DriverVerificationScreen}
        />

        {/* 10. Rider Home */}
        <Stack.Screen
          name="RiderHome"
          component={RiderHomeScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  riderContainer: {
    flex: 1,
    backgroundColor: '#F8F6F2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  riderHeading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#E86A2A',
  },

  riderSubtitle: {
    fontSize: 16,
    color: '#6E6C68',
    marginTop: 10,
  },
});

export default App;
