
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import HumRahHeader from '../components/HumRahHeader';

function CreateAccountScreen({navigation}) {
  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar
        backgroundColor="#F8F6F2"
        barStyle="dark-content"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <HumRahHeader />

        <View style={styles.headingSection}>
          <Text style={styles.heading}>
            Create your account
          </Text>

          <Text style={styles.subtitle}>
            Choose how you'd like to sign up for HumRah.
          </Text>
        </View>

        <View style={styles.buttonSection}>
          <TouchableOpacity
            style={styles.emailButton}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('SignUpEmail')
            }
          >
            <MaterialDesignIcons
              name="email-outline"
              size={20}
              color="#FFFFFF"
            />

            <Text style={styles.emailText}>
              Continue with Email
            </Text>
          </TouchableOpacity>

          <Text style={styles.recommended}>
            Recommended
          </Text>

          <TouchableOpacity
            style={styles.phoneButton}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('SignUpPhone')
            }
          >
            <MaterialDesignIcons
              name="phone-outline"
              size={20}
              color="#222222"
            />

            <Text style={styles.phoneText}>
              Continue with Phone Number
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text
              style={styles.loginLink}
              onPress={() =>
                navigation.navigate('Login')
              }
            >
              Log in
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F2',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingTop: 12,
    paddingBottom: 24,
  },

  headingSection: {
    marginTop: 30,
    paddingHorizontal: 24,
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

  buttonSection: {
    marginTop: 30,
    paddingHorizontal: 24,
  },

  emailButton: {
    backgroundColor: '#E86A2A',
    height: 52,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  emailText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  recommended: {
    fontSize: 11,
    color: '#E86A2A',
    marginTop: 16,
    marginBottom: 20,
  },

  phoneButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD8D1',
    height: 52,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  phoneText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222222',
  },

  footer: {
    marginTop: 'auto',
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: 'center',
  },

  footerText: {
    fontSize: 14,
    color: '#6E6C68',
  },

  loginLink: {
    color: '#E86A2A',
    fontWeight: 'bold',
  },
});

export default CreateAccountScreen;
