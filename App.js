
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from './screens/SplashScreen';
import CreateAccountScreen from './screens/CreateAccountScreen';
import SignUpScreen from './screens/SignUpScreen';
import CreatePasswordScreen from './screens/CreatePasswordScreen';
import ProfileSetupScreen from './screens/ProfileSetupScreen';
import ChooseModeScreen from './screens/ChooseModeScreen';
import DriverVerificationScreen from './screens/DriverVerificationScreen';
import LoginScreen from './screens/LoginScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >

        <Stack.Screen name="Splash">
          {({ navigation }) => (
            <SplashScreen
              onFinish={() =>
                navigation.replace('CreateAccount')
              }
            />
          )}
        </Stack.Screen>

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
          name="Login"
          component={LoginScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
