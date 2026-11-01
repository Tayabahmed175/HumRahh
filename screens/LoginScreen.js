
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
  StatusBar,
  Alert,
} from 'react-native';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

function LoginScreen() {

  const [loginType, setLoginType] = useState('email');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isPhone = loginType === 'phone';

  function changeLoginType(type) {
    setLoginType(type);
    setIdentifier('');
    setPassword('');
    setShowPassword(false);
  }

  function handleLogin() {
    if (!identifier.trim() || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    Alert.alert('HumRah', 'Backend login will be connected later');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar
        backgroundColor="#F8F6F2"
        barStyle="dark-content"
      />

      <ScrollView
        contentContainerStyle={styles.screen}
        keyboardShouldPersistTaps="handled"
      >

        {/* Header */}
        <View style={styles.header}>

          <MaterialDesignIcons
            name="handshake-outline"
            size={64}
            color="#E86A2A"
          />

          <Text style={styles.logo}>
            Hum<Text style={styles.orange}>Rah</Text>
          </Text>

          <Text style={styles.tagline}>
            Different people. One shared journey.
          </Text>

          <Text style={styles.welcome}>
            Welcome back
          </Text>

        </View>

        {/* Login form */}
        <View style={styles.form}>

          <Text style={styles.label}>LOGIN WITH</Text>

          <View style={styles.tabContainer}>

            <TouchableOpacity
              style={[
                styles.tab,
                isPhone && styles.activeTab,
              ]}
              onPress={() => changeLoginType('phone')}
            >
              <Text style={[
                styles.tabText,
                isPhone && styles.activeTabText,
              ]}>
                Phone number
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tab,
                !isPhone && styles.activeTab,
              ]}
              onPress={() => changeLoginType('email')}
            >
              <Text style={[
                styles.tabText,
                !isPhone && styles.activeTabText,
              ]}>
                Email address
              </Text>
            </TouchableOpacity>

          </View>

          {/* Email or phone field */}
          <Text style={styles.label}>
            {isPhone ? 'PHONE NUMBER' : 'EMAIL ADDRESS'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder={
              isPhone
                ? 'Enter your phone number'
                : 'Enter your email'
            }
            placeholderTextColor="#777777"
            keyboardType={
              isPhone ? 'phone-pad' : 'email-address'
            }
            autoCapitalize="none"
            value={identifier}
            onChangeText={setIdentifier}
          />

          {/* Password field */}
          <Text style={styles.label}>PASSWORD</Text>

          <View style={styles.passwordContainer}>

            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#777777"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialDesignIcons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={22}
                color="#777777"
              />
            </TouchableOpacity>

          </View>

          {/* Login button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          {/* Forgot password */}
          <TouchableOpacity
            onPress={() => Alert.alert('Forgot password', 'Coming soon')}
          >
            <Text style={styles.forgot}>
              Forgot password?
            </Text>
          </TouchableOpacity>

        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don't have an account?{' '}
            <Text style={styles.orange}>
              Create one
            </Text>
          </Text>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F6F2',
  },

  screen: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },

  header: {
    alignItems: 'center',
    paddingTop: 24,
  },

  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#161514',
    marginTop: 8,
  },

  orange: {
    color: '#E86A2A',
    fontWeight: 'bold',
  },

  tagline: {
    fontSize: 13,
    color: '#6E6C68',
    marginTop: 8,
    textAlign: 'center',
  },

  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#161514',
    marginTop: 28,
  },

  form: {
    width: '100%',
    paddingVertical: 12,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6C68',
    marginBottom: 8,
  },

  tabContainer: {
    flexDirection: 'row',
    height: 44,
    padding: 3,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    marginBottom: 24,
  },

  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 7,
  },

  activeTab: {
    backgroundColor: '#E86A2A',
  },

  tabText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222222',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  input: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
    marginBottom: 16,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    paddingHorizontal: 16,
  },

  passwordInput: {
    flex: 1,
    color: '#222222',
    fontSize: 15,
  },

  loginButton: {
    height: 48,
    backgroundColor: '#E86A2A',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  loginText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  forgot: {
    textAlign: 'center',
    color: '#E86A2A',
    fontSize: 14,
    marginTop: 16,
  },

  footer: {
    alignItems: 'center',
    paddingTop: 20,
  },

  footerText: {
    color: '#6E6C68',
    fontSize: 14,
  },

});

export default LoginScreen;
