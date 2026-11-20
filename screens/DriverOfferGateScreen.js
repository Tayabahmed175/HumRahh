
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import {
  DriverHeader,
  BottomCTA,
} from '../components/DriverUI';

import {
  useDriverVerification,
} from '../context/DriverVerificationContext';

import {C} from '../theme';

const requirements = [
  {
    icon: 'card-account-details-outline',
    title: 'CNIC Verification',
    subtitle: 'Front and back images of your CNIC',
  },
  {
    icon: 'face-recognition',
    title: 'Driver Selfie',
    subtitle: 'A clear photograph of yourself',
  },
  {
    icon: 'card-text-outline',
    title: 'Driving Licence',
    subtitle: 'Front, back and licence expiry',
  },
  {
    icon: 'car-outline',
    title: 'Vehicle Details',
    subtitle: 'Make, model, registration and seating',
  },
  {
    icon: 'file-document-outline',
    title: 'Vehicle Documents',
    subtitle: 'Registration and supporting documents',
  },
  {
    icon: 'camera-outline',
    title: 'Vehicle Photos',
    subtitle: 'Clear pictures of your registered vehicle',
  },
];

const ORANGE = C.orange || '#E86A2A';
const DARK = C.dark || '#161514';
const BG = C.bg || '#F8F6F2';
const GREY = C.grey || '#6E6C68';
const BORDER = C.border || '#E2DFDA';

function RequirementItem({item}) {
  return (
    <View style={styles.requirement}>
      <View style={styles.iconBox}>
        <MaterialDesignIcons
          name={item.icon}
          size={23}
          color={ORANGE}
        />
      </View>

      <View style={styles.requirementContent}>
        <Text style={styles.requirementTitle}>
          {item.title}
        </Text>

        <Text style={styles.requirementSubtitle}>
          {item.subtitle}
        </Text>
      </View>

      <MaterialDesignIcons
        name="chevron-right"
        size={20}
        color={GREY}
      />
    </View>
  );
}

export default function DriverOfferGateScreen({
  navigation,
}) {
  const {
    isVerified,
    hasSubmitted,
    identityStatus,
    vehicleStatus,
  } = useDriverVerification();

  const rejected =
    identityStatus === 'rejected' ||
    vehicleStatus === 'rejected';

  React.useEffect(() => {
    if (isVerified) {
      navigation.replace('DriverRouteStopovers');
    }
  }, [isVerified, navigation]);

  function continuePress() {
    if (isVerified) {
      navigation.replace('DriverRouteStopovers');
      return;
    }

    if (rejected || !hasSubmitted) {
      navigation.navigate('DriverVerification', {
        source: 'offerRide',
      });
      return;
    }

    navigation.navigate('DriverVerificationStatus');
  }

  const title = rejected
    ? 'Verification Needs Attention'
    : hasSubmitted
    ? 'Verification Under Review'
    : 'Verify Before Offering a Ride';

  const description = rejected
    ? 'Your verification needs correction. Review the required details before submitting again.'
    : hasSubmitted
    ? 'Your identity and vehicle details are under review. You can explore Driver Mode, but ride publishing requires approval.'
    : 'Before you can offer rides on HumRah, we need to verify your identity, driving licence and registered vehicle.';

  return (
    <View style={styles.page}>
      <DriverHeader
        navigation={navigation}
        back={true}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <MaterialDesignIcons
              name={
                hasSubmitted
                  ? 'shield-clock-outline'
                  : 'shield-account-outline'
              }
              size={43}
              color={ORANGE}
            />
          </View>

          <Text style={styles.heading}>
            {title}
          </Text>

          <Text style={styles.subtitle}>
            {description}
          </Text>
        </View>

        <View style={styles.notice}>
          <MaterialDesignIcons
            name={
              hasSubmitted
                ? 'clock-outline'
                : 'alert-circle-outline'
            }
            size={24}
            color={ORANGE}
          />

          <View style={{flex: 1}}>
            <Text style={styles.noticeTitle}>
              {hasSubmitted
                ? 'Driver approval pending'
                : 'Verification required'}
            </Text>

            <Text style={styles.noticeText}>
              Driver Home remains accessible.
              Offering and publishing a ride are
              restricted until approval.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          REQUIRED VERIFICATION
        </Text>

        <View style={styles.card}>
          {requirements.map(item => (
            <RequirementItem
              key={item.title}
              item={item}
            />
          ))}
        </View>

        <View style={styles.info}>
          <MaterialDesignIcons
            name="information-outline"
            size={21}
            color={GREY}
          />

          <Text style={styles.infoText}>
            Your information must be reviewed
            securely. Submitting documents does
            not automatically approve your
            driver or vehicle account.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.backLink}
          onPress={() =>
            navigation.navigate('DriverHome')
          }
        >
          <Text style={styles.backText}>
            Return to Driver Home
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomCTA
        label={
          rejected
            ? 'Review Verification Details'
            : hasSubmitted
            ? 'View Verification Status'
            : 'Start Verification'
        }
        onPress={continuePress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: BG,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 35,
    gap: 18,
  },

  hero: {
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingTop: 12,
  },

  heroIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FFF0E6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: DARK,
    textAlign: 'center',
  },

  subtitle: {
    color: GREY,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 12,
  },

  notice: {
    flexDirection: 'row',
    gap: 13,
    backgroundColor: '#FFF1E8',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F3D9C5',
  },

  noticeTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: DARK,
  },

  noticeText: {
    color: GREY,
    lineHeight: 20,
    fontSize: 12,
    marginTop: 6,
  },

  sectionTitle: {
    fontSize: 12,
    color: GREY,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 6,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingHorizontal: 15,
    borderColor: BORDER,
    borderWidth: 1,
  },

  requirement: {
    minHeight: 82,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: BORDER,
    borderBottomWidth: 0.5,
    gap: 13,
  },

  iconBox: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#FFF0E6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  requirementContent: {
    flex: 1,
  },

  requirementTitle: {
    color: DARK,
    fontSize: 14,
    fontWeight: '700',
  },

  requirementSubtitle: {
    color: GREY,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },

  info: {
    flexDirection: 'row',
    padding: 13,
    gap: 12,
  },

  infoText: {
    flex: 1,
    color: GREY,
    fontSize: 12,
    lineHeight: 20,
  },

  backLink: {
    alignItems: 'center',
    padding: 10,
  },

  backText: {
    color: ORANGE,
    fontSize: 13,
    fontWeight: '700',
  },
});
