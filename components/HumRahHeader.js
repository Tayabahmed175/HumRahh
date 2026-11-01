
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

function HumRahHeader() {
  return (
    <View style={styles.container}>
      <MaterialDesignIcons
        name="handshake-outline"
        size={48}
        color="#E86A2A"
      />

      <View style={styles.brand}>
        <Text style={styles.logo}>
          Hum<Text style={styles.orange}>Rah</Text>
        </Text>

        <Text style={styles.tagline}>
          Different people. One shared journey.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 8,
    gap: 12,
  },
  brand: {
    flexShrink: 1,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#161514',
  },
  orange: {
    color: '#E86A2A',
  },
  tagline: {
    fontSize: 12,
    color: '#6E6C68',
  },
});

export default HumRahHeader;
