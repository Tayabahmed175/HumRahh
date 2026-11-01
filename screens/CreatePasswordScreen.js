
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

function CreatePasswordScreen({ navigation, route }) {

  const { method, identifier } = route.params;

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Validation
  const validLength = password.length >= 8;
  const passwordsMatch =
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const canContinue = validLength && passwordsMatch;

  function handleContinue() {
  if (!canContinue) {
    Alert.alert(
      'Invalid Password',
      'Password must have at least 8 characters and both passwords must match.'
    );
    return;
  }

  navigation.navigate('ProfileSetup', {
    method: method,
    identifier: identifier,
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

        {/* Back Button */}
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

        {/* Heading */}
        <View style={styles.headingSection}>

          <Text style={styles.heading}>
            Create your password
          </Text>

          <Text style={styles.subtitle}>
            Choose a secure password for your HumRah account.
          </Text>

        </View>

        {/* Form */}
        <View style={styles.form}>

          <Text style={styles.identifier}>
            {identifier}
          </Text>

          <Text style={styles.label}>
            PASSWORD
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor="#6E6C68"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialDesignIcons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#6E6C68"
              />
            </TouchableOpacity>
          </View>

          {/* Password requirement */}
          <Text
            style={[
              styles.requirement,
              validLength && styles.validText,
            ]}
          >
            {validLength ? '✓' : '○'} At least 8 characters
          </Text>

          <Text style={styles.label}>
            CONFIRM PASSWORD
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Re-enter password"
              placeholderTextColor="#6E6C68"
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              autoCapitalize="none"
            />

            <TouchableOpacity
              onPress={() => setShowConfirm(!showConfirm)}
            >
              <MaterialDesignIcons
                name={showConfirm ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#6E6C68"
              />
            </TouchableOpacity>
          </View>

          {/* Mismatch message */}
          {confirmPassword.length > 0 && (
            <Text
              style={[
                styles.matchMessage,
                passwordsMatch
                  ? styles.validText
                  : styles.errorText,
              ]}
            >
              {passwordsMatch
                ? '✓ Passwords match'
                : 'Passwords do not match'}
            </Text>
          )}

          {/* Continue */}
          <TouchableOpacity
            style={[
              styles.continueButton,
              !canContinue && styles.disabledButton,
            ]}
            disabled={!canContinue}
            onPress={handleContinue}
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
    marginTop: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#161514',
  },
  subtitle: {
    color: '#6E6C68',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  identifier: {
    fontSize: 13,
    color: '#6E6C68',
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6C68',
    marginBottom: 8,
  },
  inputContainer: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#222222',
    paddingVertical: 0,
  },
  requirement: {
    fontSize: 12,
    color: '#6E6C68',
    marginTop: 12,
    marginBottom: 24,
  },
  validText: {
    color: '#24834B',
  },
  errorText: {
    color: '#D64545',
  },
  matchMessage: {
    fontSize: 12,
    marginTop: 12,
  },
  continueButton: {
    height: 48,
    backgroundColor: '#E86A2A',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  disabledButton: {
    backgroundColor: '#B9B4AE',
  },
  continueText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 36,
    alignItems: 'center',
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

export default CreatePasswordScreen;
