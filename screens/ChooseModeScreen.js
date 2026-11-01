
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import HumRahHeader from '../components/HumRahHeader';

function ChooseModeScreen({ navigation }) {
  const [selectedMode, setSelectedMode] = useState(null);

  function handleContinue() {
    if (selectedMode === 'driver') {
      navigation.navigate('DriverVerification');
    } else if (selectedMode === 'rider') {
      navigation.navigate('RiderHome');
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F8F6F2"
        barStyle="dark-content"
      />

      {/* Working Back Button */}
      <TouchableOpacity
  style={styles.backButton}
  onPress={() => navigation.goBack()}
  activeOpacity={0.7}
  hitSlop={{
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
  }}
>
  <MaterialDesignIcons
    name="arrow-left"
    size={24}
    color="#222222"
  />
</TouchableOpacity>

      <HumRahHeader />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.heading}>
          How will you use HumRah?
        </Text>

        <Text style={styles.description}>
          Choose how you'd like to get started.
          You can use both modes after completing
          the required verification.
        </Text>

        {/* Rider Mode */}
        <TouchableOpacity
          style={[
            styles.modeCard,
            selectedMode === 'rider' && styles.selectedCard,
          ]}
          onPress={() => setSelectedMode('rider')}
          activeOpacity={0.8}
        >
          <View style={styles.cardTop}>
            <Text style={styles.modeLabel}>Rider Mode</Text>
            <MaterialDesignIcons
              name={selectedMode === 'rider'
                ? 'radiobox-marked'
                : 'radiobox-blank'}
              size={24}
              color={selectedMode === 'rider'
                ? '#E86A2A'
                : '#B9B4AE'}
            />
          </View>

          <MaterialDesignIcons
            name="map-marker-path"
            size={30}
            color="#E86A2A"
          />

          <Text style={styles.cardTitle}>Find Rides</Text>

          <Text style={styles.cardText}>
            Join drivers whose journeys match your route.
          </Text>
        </TouchableOpacity>

        {/* Driver Mode */}
        <TouchableOpacity
          style={[
            styles.modeCard,
            selectedMode === 'driver' && styles.selectedCard,
          ]}
          onPress={() => setSelectedMode('driver')}
          activeOpacity={0.8}
        >
          <View style={styles.cardTop}>
            <Text style={styles.modeLabel}>Driver Mode</Text>
            <MaterialDesignIcons
              name={selectedMode === 'driver'
                ? 'radiobox-marked'
                : 'radiobox-blank'}
              size={24}
              color={selectedMode === 'driver'
                ? '#E86A2A'
                : '#B9B4AE'}
            />
          </View>

          <MaterialDesignIcons
            name="car-outline"
            size={30}
            color="#E86A2A"
          />

          <Text style={styles.cardTitle}>Offer Rides</Text>

          <Text style={styles.cardText}>
            Share available seats when you're already
            travelling somewhere.
          </Text>

          <Text style={styles.verificationText}>
            Verification required
          </Text>

          <Text style={styles.smallText}>
            You'll need to verify your identity,
            driving licence and vehicle before
            offering rides.
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedMode && styles.disabledButton,
          ]}
          onPress={handleContinue}
          disabled={!selectedMode}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F2',
  },
  backButton: {
  width: 48,
  height: 48,
  marginLeft: 16,
  marginTop: 16,
  alignItems: 'center',
  justifyContent: 'center',

  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 32,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#161514',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#6E6C68',
    marginTop: 8,
    marginBottom: 24,
  },
  modeCard: {
    minHeight: 196,
    backgroundColor: '#FFFEFC',
    borderWidth: 1,
    borderColor: '#DDD8D1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 8,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#E86A2A',
    backgroundColor: '#FFF7F0',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modeLabel: {
    fontSize: 12,
    color: '#6E6C68',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#161514',
  },
  cardText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6E6C68',
  },
  verificationText: {
    color: '#E86A2A',
    fontSize: 12,
    marginTop: 4,
  },
  smallText: {
    fontSize: 11,
    color: '#6E6C68',
    lineHeight: 16,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2DFDA',
  },
  continueButton: {
    backgroundColor: '#E86A2A',
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: '#B9B4AE',
  },
  continueText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default ChooseModeScreen;
