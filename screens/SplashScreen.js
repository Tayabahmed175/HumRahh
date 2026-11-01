
import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ImageBackground,
  Animated,
} from 'react-native';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const SplashScreen = ({ onFinish }) => {

  // Store current percentage
  const [percentage, setPercentage] = useState(0);

  // Animated value starts at 0
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {

    // Update percentage while animation is running
    const listener = progress.addListener(({ value }) => {
      setPercentage(Math.round(value));
    });

    // Animate from 0 to 100 in 3 seconds
    const animation = Animated.timing(progress, {
      toValue: 100,
      duration: 3000,
      useNativeDriver: false,
    });

    animation.start(({ finished }) => {
      if (finished && onFinish) {
        onFinish();
      }
    });

    // Cleanup
    return () => {
      animation.stop();
      progress.removeListener(listener);
    };

  }, [progress, onFinish]);

  return (
    <ImageBackground
  source={require('../src/assets/images/splash.png.png')}
      style={styles.container}
      resizeMode="cover"
    >

      <StatusBar
        backgroundColor="#252525"
        barStyle="light-content"
      />

      <View style={styles.overlay}>

        {/* Center section */}
        <View style={styles.centerContent}>

          {/* Handshake logo */}
          <MaterialDesignIcons
            name="handshake-outline"
            size={80}
            color="#E86A2A"
          />

          {/* App name */}
          <View style={styles.logoRow}>
            <Text style={styles.hum}>Hum</Text>
            <Text style={styles.rah}>Rah</Text>
          </View>

          {/* Tagline */}
          <Text style={styles.tagline}>
            Different people. One shared journey.
          </Text>

        </View>

        {/* Bottom section */}
        <View style={styles.footer}>

          {/* Loading bar */}
          <View style={styles.loadingSection}>

            <View style={styles.loadingTrack}>

              <Animated.View
                style={[
                  styles.loadingFill,
                  {
                    width: progress.interpolate({
                      inputRange: [0, 100],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />

            </View>

            <Text style={styles.percentage}>
              {percentage}%
            </Text>

          </View>

          {/* Figma footer */}
          <Text style={styles.footerText}>
            A SHARED JOURNEY INITIATIVE
          </Text>

          <View style={styles.homeIndicator} />

        </View>

      </View>

    </ImageBackground>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(37,37,37,0.72)',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 32,
  },

  logoRow: {
    flexDirection: 'row',
    marginTop: 32,
  },

  hum: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#F5F2EC',
  },

  rah: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E86A2A',
  },

  tagline: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 21,
    textAlign: 'center',
    color: 'rgba(245,242,236,0.8)',
  },

  footer: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 12,
  },

  loadingSection: {
    width: '80%',
    alignItems: 'center',
    marginBottom: 30,
  },

  loadingTrack: {
    width: '100%',
    height: 5,
    backgroundColor: 'rgba(245,242,236,0.25)',
    borderRadius: 10,
    overflow: 'hidden',
  },

  loadingFill: {
    height: '100%',
    backgroundColor: '#E86A2A',
    borderRadius: 10,
  },

  percentage: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: '600',
    color: '#F5F2EC',
  },

  footerText: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    color: '#F5F2EC',
    opacity: 0.4,
  },

  homeIndicator: {
    width: 134,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#F5F2EC',
    opacity: 0.3,
    marginTop: 24,
  },

});

export default SplashScreen;
