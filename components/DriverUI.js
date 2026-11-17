
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import { C } from '../theme';

export function DriverHeader({
  navigation,
  back = true,
}) {
  function handleHeaderPress() {
    if (back) {
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    } else {
      navigation.navigate('DriverNavigationDrawer');
    }
  }

  return (
    <View style={s.header}>
      <TouchableOpacity
        style={s.headerSide}
        onPress={handleHeaderPress}
        activeOpacity={0.7}
        accessibilityLabel={
          back ? 'Go back' : 'Open navigation drawer'
        }
      >
        <MaterialDesignIcons
          name={back ? 'arrow-left' : 'menu'}
          size={23}
          color={C.dark}
        />
      </TouchableOpacity>

      <View style={s.brand}>
        <MaterialDesignIcons
          name="handshake-outline"
          size={21}
          color={C.orange}
        />

        <Text style={s.brandText}>
          Hum
          <Text style={{ color: C.orange }}>
            Rah
          </Text>
        </Text>
      </View>

      <TouchableOpacity
        style={s.headerSide}
        onPress={() =>
          navigation.navigate('DriverAcceptedRiders')
        }
        activeOpacity={0.7}
        accessibilityLabel="Open driver safety and ride information"
      >
        <MaterialDesignIcons
          name="shield-outline"
          size={20}
          color={C.grey}
        />
      </TouchableOpacity>
    </View>
  );
}

export function Heading({ title, subtitle }) {
  return (
    <View style={s.heading}>
      <Text style={s.title}>{title}</Text>

      {!!subtitle && (
        <Text style={s.subtitle}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  secondary = false,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        s.button,
        secondary && s.secondary,
        disabled && { opacity: 0.45 },
      ]}
    >
      <Text
        style={[
          s.buttonText,
          secondary && { color: C.orange },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function Card({ children, style }) {
  return (
    <View style={[s.card, style]}>
      {children}
    </View>
  );
}

export function InfoRow({
  label,
  value,
  onPress,
}) {
  const Wrapper = onPress
    ? TouchableOpacity
    : View;

  return (
    <Wrapper
      onPress={onPress}
      style={s.infoRow}
    >
      <Text style={s.infoLabel}>
        {label}
      </Text>

      <Text
        style={s.infoValue}
        numberOfLines={2}
      >
        {value}
      </Text>

      {onPress && (
        <MaterialDesignIcons
          name="chevron-right"
          size={18}
          color={C.grey}
        />
      )}
    </Wrapper>
  );
}

export function BottomCTA({
  label,
  onPress,
  disabled,
}) {
  return (
    <View style={s.bottom}>
      <PrimaryButton
        label={label}
        onPress={onPress}
        disabled={disabled}
      />
    </View>
  );
}

export function Chip({
  label,
  selected,
  onPress,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        s.chip,
        selected && s.chipSelected,
      ]}
    >
      <Text
        style={[
          s.chipText,
          selected && {
            color: C.orange,
            fontWeight: '700',
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export const common = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: C.bg,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    gap: 15,
  },

  text: {
    fontSize: 14,
    color: C.dark,
  },

  muted: {
    fontSize: 12,
    color: C.grey,
    lineHeight: 19,
  },

  section: {
    color: C.dark,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 11,
  },
});

const s = StyleSheet.create({
  header: {
    height: 56,
    marginHorizontal: 14,
    marginTop: 4,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.96)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    elevation: 3,
  },

  headerSide: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  brandText: {
    fontSize: 20,
    color: C.dark,
    fontWeight: '800',
  },

  heading: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 5,
  },

  title: {
    fontWeight: '800',
    color: C.dark,
    fontSize: 22,
  },

  subtitle: {
    color: C.grey,
    fontSize: 12,
    marginTop: 8,
    lineHeight: 19,
  },

  card: {
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F1EEEA',
  },

  button: {
    height: 52,
    backgroundColor: C.orange,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondary: {
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.orange,
  },

  buttonText: {
    fontWeight: '800',
    color: C.white,
    fontSize: 16,
  },

  bottom: {
    padding: 18,
    backgroundColor: C.bg,
    borderTopColor: C.border,
    borderTopWidth: 1,
  },

  infoRow: {
    flexDirection: 'row',
    minHeight: 39,
    alignItems: 'center',
    gap: 10,
    borderBottomColor: C.border,
    borderBottomWidth: 0.6,
  },

  infoLabel: {
    flex: 1,
    color: C.grey,
    fontSize: 12,
  },

  infoValue: {
    flex: 1.5,
    color: C.dark,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
  },

  chip: {
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: C.white,
    marginRight: 7,
    marginBottom: 7,
  },

  chipSelected: {
    borderColor: C.orange,
    backgroundColor: C.lightOrange,
  },

  chipText: {
    color: C.grey,
    fontSize: 12,
  },
});
