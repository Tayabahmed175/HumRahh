
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
  StatusBar,
} from 'react-native';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const ORANGE = '#E86A2A';
const BACKGROUND = '#F8F6F2';
const DARK = '#161514';
const GREY = '#6E6C68';

function LoginScreen({ navigation }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loginMethod, setLoginMethod] = useState('email');

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, '');
    return (
      /^03\d{9}$/.test(digits) ||
      /^923\d{9}$/.test(digits)
    );
  }

  function handleLogin() {
    if (!identifier.trim()) {
      Alert.alert(
        'Required',
        loginMethod === 'email'
          ? 'Please enter your email.'
          : 'Please enter your phone number.'
      );
      return;
    }

    if (loginMethod === 'email' && !isValidEmail(identifier)) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address.'
      );
      return;
    }

    if (loginMethod === 'phone' && !isValidPhone(identifier)) {
      Alert.alert(
        'Invalid Phone',
        'Enter a valid Pakistani mobile number.'
      );
      return;
    }

    if (!password.trim()) {
      Alert.alert(
        'Required',
        'Please enter your password.'
      );
      return;
    }

    // Authentication must be connected to ASP.NET Core API.
    // Do not navigate to a protected screen before login succeeds.
    Alert.alert(
      'Login Not Connected',
      'Login validation is ready. Connect this screen to your ASP.NET Core authentication API to sign in.'
    );
  }

  function switchMethod(method) {
    setLoginMethod(method);
    setIdentifier('');
    setPassword('');
    setShowPassword(false);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={BACKGROUND}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <MaterialDesignIcons
            name="handshake-outline"
            size={58}
            color={ORANGE}
          />

          <View style={styles.logoRow}>
            <Text style={styles.logoHum}>
              Hum
            </Text>

            <Text style={styles.logoRah}>
              Rah
            </Text>
          </View>

          <Text style={styles.tagline}>
            Different people. One shared journey.
          </Text>
        </View>

        {/* Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>
            Welcome Back
          </Text>

          <Text style={styles.subheading}>
            Log in to continue your journey
          </Text>
        </View>

        {/* Email / Phone Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              loginMethod === 'email' &&
                styles.activeTab,
            ]}
            onPress={() => switchMethod('email')}
          >
            <MaterialDesignIcons
              name="email-outline"
              size={18}
              color={
                loginMethod === 'email'
                  ? ORANGE
                  : GREY
              }
            />

            <Text
              style={[
                styles.tabText,
                loginMethod === 'email' &&
                  styles.activeTabText,
              ]}
            >
              Email
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              loginMethod === 'phone' &&
                styles.activeTab,
            ]}
            onPress={() => switchMethod('phone')}
          >
            <MaterialDesignIcons
              name="phone-outline"
              size={18}
              color={
                loginMethod === 'phone'
                  ? ORANGE
                  : GREY
              }
            />

            <Text
              style={[
                styles.tabText,
                loginMethod === 'phone' &&
                  styles.activeTabText,
              ]}
            >
              Phone
            </Text>
          </TouchableOpacity>
        </View>

        {/* Identifier */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            {loginMethod === 'email'
              ? 'Email Address'
              : 'Phone Number'}
          </Text>

          <View style={styles.inputContainer}>
            <MaterialDesignIcons
              name={
                loginMethod === 'email'
                  ? 'email-outline'
                  : 'phone-outline'
              }
              size={21}
              color={GREY}
            />

            <TextInput
              style={styles.input}
              value={identifier}
              onChangeText={setIdentifier}
              placeholder={
                loginMethod === 'email'
                  ? 'Enter your email address'
                  : '03XXXXXXXXX'
              }
              placeholderTextColor="#99948F"
              keyboardType={
                loginMethod === 'email'
                  ? 'email-address'
                  : 'phone-pad'
              }
              autoCapitalize="none"
              autoCorrect={false}
              textContentType={
                loginMethod === 'email'
                  ? 'emailAddress'
                  : 'telephoneNumber'
              }
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Password
          </Text>

          <View style={styles.inputContainer}>
            <MaterialDesignIcons
              name="lock-outline"
              size={21}
              color={GREY}
            />

            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#99948F"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="password"
            />

            <TouchableOpacity
              onPress={() =>
                setShowPassword(!showPassword)
              }
              hitSlop={10}
              accessibilityLabel={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
            >
              <MaterialDesignIcons
                name={
                  showPassword
                    ? 'eye-off-outline'
                    : 'eye-outline'
                }
                size={22}
                color={GREY}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Log In Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>
            Log In
          </Text>

          <MaterialDesignIcons
            name="arrow-right"
            size={21}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        {/* Create Account Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>
            Don't have an account?{' '}
          </Text>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('CreateAccount')
            }
            accessibilityRole="button"
          >
            <Text style={styles.signupLink}>
              Create one
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 40,
    justifyContent: 'center',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 38,
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  logoHum: {
    fontSize: 37,
    fontWeight: '800',
    color: DARK,
  },

  logoRah: {
    fontSize: 37,
    fontWeight: '800',
    color: ORANGE,
  },

  tagline: {
    fontSize: 12,
    color: GREY,
    marginTop: 8,
    textAlign: 'center',
  },

  headingContainer: {
    marginBottom: 28,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: DARK,
  },

  subheading: {
    fontSize: 14,
    color: GREY,
    marginTop: 8,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#EEEAE4',
    borderRadius: 12,
    padding: 5,
    marginBottom: 26,
  },

  tab: {
    flex: 1,
    height: 44,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },

  activeTab: {
    backgroundColor: '#FFFFFF',
  },

  tabText: {
    fontSize: 14,
    color: GREY,
    fontWeight: '500',
  },

  activeTabText: {
    color: ORANGE,
    fontWeight: '700',
  },

  inputGroup: {
    marginBottom: 22,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: DARK,
    marginBottom: 10,
  },

  inputContainer: {
    minHeight: 54,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: DARK,
    paddingVertical: 12,
  },

  loginButton: {
    height: 54,
    backgroundColor: ORANGE,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 12,
  },

  loginButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 28,
  },

  signupText: {
    fontSize: 14,
    color: GREY,
  },

  signupLink: {
    fontSize: 14,
    fontWeight: '700',
    color: ORANGE,
  },
});

export default LoginScreen;
