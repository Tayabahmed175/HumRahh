
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import HumRahHeader from '../components/HumRahHeader';

function SignUpScreen({ navigation, route }) {

  const isEmail = route.name === 'SignUpEmail';
  const [identifier, setIdentifier] = useState('');

  function handleContinue() {

    const value = identifier.trim();

    if (isEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(value)) {
        Alert.alert('Invalid Email', 'Enter a valid email address.');
        return;
      }
    } else {
      // Basic Pakistan mobile number check
      const phoneRegex = /^(03\d{9}|\+923\d{9})$/;

      if (!phoneRegex.test(value)) {
        Alert.alert(
          'Invalid Phone Number',
          'Enter a number like 03XXXXXXXXX or +923XXXXXXXXX.'
        );
        return;
      }
    }

    navigation.navigate(isEmail ? 'CreatePassword' : 'VerifyPhone', {
      method: isEmail ? 'email' : 'phone',
      identifier: value,
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F8F6F2"
        barStyle="dark-content"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >

        {/* Back arrow */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialDesignIcons
            name="arrow-left"
            size={24}
            color="#222222"
          />
        </TouchableOpacity>

        <HumRahHeader />

        <View style={styles.headingSection}>

          <Text style={styles.heading}>
            {isEmail
              ? 'Sign up with email'
              : 'Sign up with phone'}
          </Text>

          <Text style={styles.subtitle}>
            {isEmail
              ? 'Enter your email address to get started.'
              : 'Enter your phone number to get started.'}
          </Text>

        </View>

        <View style={styles.form}>

          <Text style={styles.label}>
            {isEmail ? 'EMAIL ADDRESS' : 'PHONE NUMBER'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder={
              isEmail
                ? 'name@example.com'
                : '03XXXXXXXXX'
            }
            placeholderTextColor="#6E6C68"
            keyboardType={
              isEmail ? 'email-address' : 'phone-pad'
            }
            autoCapitalize="none"
            autoCorrect={false}
            value={identifier}
            onChangeText={setIdentifier}
          />

          <Text style={styles.note}>
            {isEmail
              ? "We'll use this email for account verification and important account updates."
              : "We'll use this phone number for account verification and important updates."}
          </Text>

          <TouchableOpacity
            style={[
              styles.continueButton,
              !identifier.trim() && styles.disabledButton,
            ]}
            onPress={handleContinue}
            disabled={!identifier.trim()}
          >
            <Text style={styles.continueText}>
              Continue
            </Text>
          </TouchableOpacity>

        </View>

        <TouchableOpacity
          style={styles.footer}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text style={styles.orange}>Log in</Text>
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F2',
  },
  content: {
    flexGrow: 1,
    paddingTop: 12,
    paddingBottom: 30,
  },
  backButton: {
  width: 48,
  height: 48,
  marginLeft: 16,
  marginTop: 16,
  alignItems: 'center',
  justifyContent: 'center',
},
  headingSection: {
    paddingHorizontal: 24,
    marginTop: 36,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#161514',
  },
  subtitle: {
    fontSize: 14,
    color: '#6E6C68',
    marginTop: 8,
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 24,
    marginTop: 48,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6C68',
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2DFDA',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
  },
  note: {
    color: '#6E6C68',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 20,
  },
  continueButton: {
    backgroundColor: '#E86A2A',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  disabledButton: {
    backgroundColor: '#B9B4AE',
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingTop: 40,
  },
  footerText: {
    fontSize: 14,
    color: '#6E6C68',
  },
  orange: {
    color: '#E86A2A',
    fontWeight: 'bold',
  },
});

export default SignUpScreen;
