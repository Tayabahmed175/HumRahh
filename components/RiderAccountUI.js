import React, { useRef } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePreventRemove } from '@react-navigation/native';
import { C, s, Icon, Txt, Muted, Title, Card, Btn } from './RiderUI';
import { useRider } from '../context/RiderContext';

export { C, s, Icon, Txt, Muted, Title, Card, Btn };
export function useAccount() {
  const { state, patch } = useRider();
  const profile = state.profile || {};
  const update = changes =>
    patch(old => ({ profile: { ...old.profile, ...changes } }));
  return {
    state,
    patch,
    profile,
    update,
    contacts: profile.emergencyContacts || [],
  };
}
export function useFormExit(navigation, dirty) {
  const allow = useRef(false);
  usePreventRemove(dirty, ({ data }) => {
    if (allow.current) {
      navigation.dispatch(data.action);
      return;
    }
    Alert.alert(
      'Discard changes?',
      'Your unsaved changes will be lost.',
      [
        { text: 'Keep editing', style: 'cancel' },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => {
            allow.current = true;
            navigation.dispatch(data.action);
          },
        },
      ],
      { cancelable: true },
    );
  });
  return () => {
    allow.current = true;
    navigation.goBack();
  };
}
export function AccountPage({
  navigation,
  title,
  subtitle,
  children,
  action,
  onAction,
  cancel = false,
  disabled = false,
}) {
  return (
    <SafeAreaView style={s.page}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={s.header}>
        <TouchableOpacity
          accessibilityLabel="Back"
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={22} color={C.dark} />
        </TouchableOpacity>
        <View style={s.brand}>
          <Icon name="handshake-outline" color="#F7A37D" size={19} />
          <Txt style={s.brandText}>
            Hum<Txt style={[s.brandText, s.orange]}>Rah</Txt>
          </Txt>
        </View>
        <TouchableOpacity
          style={s.row}
          onPress={() => navigation.navigate('RiderSafetySecurity')}
        >
          <Icon name="shield-outline" size={20} color={C.orange} />
          <Muted>Safety</Muted>
        </TouchableOpacity>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={s.flex}
          contentContainerStyle={[s.body, { paddingTop: 20, gap: 12 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Title>{title}</Title>
          {!!subtitle && <Muted>{subtitle}</Muted>}
          {children}
        </ScrollView>
        {!!action && (
          <View style={s.footer}>
            {cancel && (
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{ padding: 10 }}
              >
                <Muted style={s.center}>Cancel</Muted>
              </TouchableOpacity>
            )}
            <Btn disabled={disabled} onPress={onAction}>
              {action}
            </Btn>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Item({ title, subtitle, icon, onPress, children }) {
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress}>
      <Card>
        <View style={s.row}>
          {!!icon && <Icon name={icon} color={C.orange} size={22} />}
          <View style={s.flex}>
            <Txt style={s.bold}>{title}</Txt>
            {!!subtitle && <Muted>{subtitle}</Muted>}
            {children}
          </View>
          <Icon name="chevron-right" color={C.orange} size={22} />
        </View>
      </Card>
    </TouchableOpacity>
  );
}
export function Value({ label, value, color }) {
  return (
    <View style={{ gap: 4 }}>
      <Muted style={{ fontSize: 10, textTransform: 'uppercase' }}>
        {label}
      </Muted>
      <Txt style={{ color: color || C.dark }}>{value || 'Not added'}</Txt>
    </View>
  );
}
export function Input({ label, style, ...props }) {
  return (
    <View style={{ gap: 6 }}>
      <Muted>{label}</Muted>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={C.grey}
        style={[a.input, style]}
        {...props}
      />
    </View>
  );
}
export function Note({ title, children }) {
  return (
    <Card>
      <Txt style={s.bold}>{title}</Txt>
      <Muted>{children}</Muted>
    </Card>
  );
}
export function Empty({ icon, title, children }) {
  return (
    <Card style={{ paddingVertical: 24, gap: 12 }}>
      <Icon name={icon} size={28} color={C.orange} />
      <Txt style={s.bold}>{title}</Txt>
      <Muted>{children}</Muted>
    </Card>
  );
}
export function Options({ values, value, onChange, multi = false }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {values.map(v => {
        const selected = multi ? value.includes(v) : value === v;
        return (
          <TouchableOpacity
            key={v}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() =>
              onChange(
                multi
                  ? selected
                    ? value.filter(x => x !== v)
                    : [...value, v]
                  : v,
              )
            }
            style={[
              a.option,
              selected && { borderColor: C.orange, backgroundColor: '#FCEFE2' },
            ]}
          >
            <Txt style={{ color: selected ? C.orange : C.dark }}>{v}</Txt>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
export function PrimaryToggle({ selected, onPress }) {
  return (
    <TouchableOpacity
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
    >
      <Card>
        <View style={s.row}>
          <View style={s.flex}>
            <Txt style={s.bold}>Set as primary contact</Txt>
            <Muted>Use this contact first in emergencies.</Muted>
          </View>
          <Icon
            name={selected ? 'radiobox-marked' : 'radiobox-blank'}
            size={23}
            color={C.orange}
          />
        </View>
      </Card>
    </TouchableOpacity>
  );
}
export const normalizePhone = value =>
  String(value || '').replace(/[\s()-]/g, '');
export const validPhone = value =>
  /^\+[1-9]\d{7,14}$/.test(normalizePhone(value));
export const emailValid = value =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const a = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 9,
    minHeight: 50,
    paddingHorizontal: 12,
    paddingVertical: 9,
    color: C.dark,
    fontSize: 14,
    backgroundColor: C.white,
  },
  option: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: C.white,
  },
});
