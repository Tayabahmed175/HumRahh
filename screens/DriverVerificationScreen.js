
import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  StatusBar,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

import {launchCamera} from 'react-native-image-picker';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import HumRahHeader from '../components/HumRahHeader';

import {
  useDriverVerification,
} from '../context/DriverVerificationContext';

const ORANGE = '#E86A2A';
const BG = '#F8F6F2';
const BORDER = '#E2DFDA';
const DARK = '#161514';
const GREY = '#6E6C68';

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label} *</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#888580"
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );
}

function CameraUpload({label, photo, onCapture}) {
  return (
    <View style={styles.uploadWrapper}>
      <Text style={styles.label}>{label} *</Text>

      <TouchableOpacity
        style={styles.uploadBox}
        onPress={onCapture}
        activeOpacity={0.7}
      >
        {photo?.uri ? (
          <>
            <Image
              source={{uri: photo.uri}}
              style={styles.preview}
              resizeMode="cover"
            />

            <View style={styles.retakeRow}>
              <MaterialDesignIcons
                name="camera-retake-outline"
                size={19}
                color={ORANGE}
              />
              <Text style={styles.retakeText}>
                Retake Photo
              </Text>
            </View>
          </>
        ) : (
          <>
            <MaterialDesignIcons
              name="camera-outline"
              size={30}
              color={ORANGE}
            />
            <Text style={styles.uploadText}>
              Take Photo
            </Text>
            <Text style={styles.uploadHint}>
              Tap to open camera
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}

export default function DriverVerificationScreen({
  navigation,
}) {
  const {submitVerification} =
    useDriverVerification();

  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState({});
  const [cameraBusy, setCameraBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showVehicleTypes, setShowVehicleTypes] =
    useState(false);

  const [form, setForm] = useState({
    cnic: '',
    licenceNumber: '',
    expiryDate: '',
    vehicleType: '',
    year: '',
    make: '',
    model: '',
    registration: '',
    color: '',
  });

  function update(field, value) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  }

  async function takePhoto(key) {
    if (cameraBusy || submitting) {
      return;
    }

    setCameraBusy(true);

    try {
      const response = await launchCamera({
        mediaType: 'photo',
        cameraType:
          key === 'driverPhoto' ? 'front' : 'back',
        quality: 0.85,
        maxWidth: 1920,
        maxHeight: 1920,
        saveToPhotos: false,
      });

      if (response.didCancel) {
        return;
      }

      if (response.errorCode) {
        Alert.alert(
          'Camera Error',
          response.errorMessage ||
            'Unable to open camera. Check camera permissions.',
        );
        return;
      }

      const photo = response.assets?.[0];

      if (photo?.uri) {
        setPhotos(previous => ({
          ...previous,
          [key]: {
            uri: photo.uri,
            fileName: photo.fileName,
            type: photo.type,
            fileSize: photo.fileSize,
          },
        }));
      }
    } catch (error) {
      Alert.alert(
        'Camera Error',
        error.message ||
          'Could not capture a photo.',
      );
    } finally {
      setCameraBusy(false);
    }
  }

  function handleBack() {
    if (step > 1) {
      setStep(previous => previous - 1);
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('DriverHome');
    }
  }

  function isValidExpiry(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const expiry = new Date(
      value + 'T00:00:00',
    );

    if (Number.isNaN(expiry.getTime())) {
      return false;
    }

    const actualDate = [
      expiry.getFullYear(),
      String(expiry.getMonth() + 1).padStart(2, '0'),
      String(expiry.getDate()).padStart(2, '0'),
    ].join('-');

    return (
      actualDate === value &&
      expiry > new Date(new Date().toDateString())
    );
  }

  function handleContinue() {
    if (submitting || cameraBusy) {
      return;
    }

    // STEP 1: IDENTITY

    if (step === 1) {
      const cnicDigits = form.cnic.replace(/\D/g, '');

      if (cnicDigits.length !== 13) {
        Alert.alert(
          'Invalid CNIC',
          'Enter your 13-digit CNIC number.',
        );
        return;
      }

      if (
        !photos.cnicFront ||
        !photos.cnicBack ||
        !photos.driverPhoto
      ) {
        Alert.alert(
          'Missing Photos',
          'Take photos of the CNIC front, CNIC back and yourself.',
        );
        return;
      }

      setStep(2);
      return;
    }

    // STEP 2: DRIVING LICENCE

    if (step === 2) {
      if (!form.licenceNumber.trim()) {
        Alert.alert(
          'Required',
          'Enter your driving licence number.',
        );
        return;
      }

      if (!isValidExpiry(form.expiryDate)) {
        Alert.alert(
          'Invalid Expiry Date',
          'Enter a future expiry date in YYYY-MM-DD format.',
        );
        return;
      }

      if (!photos.licenceFront || !photos.licenceBack) {
        Alert.alert(
          'Missing Photos',
          'Take photos of both sides of the driving licence.',
        );
        return;
      }

      setStep(3);
      return;
    }

    // STEP 3: VEHICLE DETAILS

    const requiredFields = [
      'vehicleType',
      'year',
      'make',
      'model',
      'registration',
      'color',
    ];

    if (
      requiredFields.some(
        field => !String(form[field]).trim(),
      )
    ) {
      Alert.alert(
        'Missing Information',
        'Please complete all vehicle fields.',
      );
      return;
    }

    const year = Number(form.year);
    const currentYear = new Date().getFullYear();

    if (
      !/^\d{4}$/.test(form.year) ||
      year < 1900 ||
      year > currentYear + 1
    ) {
      Alert.alert(
        'Invalid Year',
        'Please enter a valid vehicle year.',
      );
      return;
    }

    if (
      !photos.vehicleDocument ||
      !photos.vehicleFront ||
      !photos.vehicleRear
    ) {
      Alert.alert(
        'Missing Vehicle Photos',
        'Take photos of the vehicle registration document, front and rear.',
      );
      return;
    }

    // ALL DEMO FORM REQUIREMENTS COMPLETED

    setSubmitting(true);

    // Do not place CNIC, licence number, or
    // sensitive photo URIs in global context.

    submitVerification({
      vehicleType: form.vehicleType,
      vehicleYear: form.year,
      vehicleMake: form.make,
      vehicleModel: form.model,
      vehicleColor: form.color,
    });

    Alert.alert(
      'Demo Verification Complete',
      'All required information has been entered for the HumRah frontend demonstration. You can now offer a ride in demo mode. This is not an official driver approval.',
      [
        {
          text: 'Continue to Driver Home',
          onPress: () => {
            navigation.replace('DriverHome');
          },
        },
      ],
    );
  }

  const stepNames = [
    'Identity',
    'Documents',
    'Vehicle',
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios' ? 'padding' : undefined
      }
    >
      <StatusBar
        backgroundColor={BG}
        barStyle="dark-content"
      />

      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBack}
        hitSlop={10}
        accessibilityLabel="Go back"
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
          Driver Verification
        </Text>

        <Text style={styles.subtitle}>
          Complete your identity, driving licence
          and vehicle details to offer rides in
          demo mode.
        </Text>
      </View>

      <View style={styles.stepper}>
        {stepNames.map((name, index) => {
          const number = index + 1;
          const active = step === number;
          const completed = step > number;

          return (
            <View key={name} style={styles.stepItem}>
              <View
                style={[
                  styles.stepCircle,
                  active && styles.activeCircle,
                  completed && styles.completedCircle,
                ]}
              >
                {completed ? (
                  <MaterialDesignIcons
                    name="check"
                    size={16}
                    color="#FFFFFF"
                  />
                ) : (
                  <Text
                    style={[
                      styles.stepNumber,
                      active && styles.activeStepNumber,
                    ]}
                  >
                    {number}
                  </Text>
                )}
              </View>

              <Text style={styles.stepLabel}>
                {name}
              </Text>
            </View>
          );
        })}
      </View>

      <ScrollView
        key={step}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* STEP 1: IDENTITY */}

        {step === 1 && (
          <View>
            <Text style={styles.sectionTitle}>
              Identity
            </Text>

            <FormField
              label="CNIC Number"
              value={form.cnic}
              onChangeText={value =>
                update('cnic', value)
              }
              placeholder="12345-1234567-1"
              keyboardType="number-pad"
            />

            <View style={styles.row}>
              <View style={styles.half}>
                <CameraUpload
                  label="CNIC Front"
                  photo={photos.cnicFront}
                  onCapture={() =>
                    takePhoto('cnicFront')
                  }
                />
              </View>

              <View style={styles.half}>
                <CameraUpload
                  label="CNIC Back"
                  photo={photos.cnicBack}
                  onCapture={() =>
                    takePhoto('cnicBack')
                  }
                />
              </View>
            </View>

            <CameraUpload
              label="Driver Picture"
              photo={photos.driverPhoto}
              onCapture={() =>
                takePhoto('driverPhoto')
              }
            />
          </View>
        )}

        {/* STEP 2: DRIVING LICENCE */}

        {step === 2 && (
          <View>
            <Text style={styles.sectionTitle}>
              Document Verification
            </Text>

            <FormField
              label="Driving Licence Number"
              value={form.licenceNumber}
              onChangeText={value =>
                update('licenceNumber', value)
              }
              placeholder="Enter licence number"
            />

            <FormField
              label="Licence Expiry Date"
              value={form.expiryDate}
              onChangeText={value =>
                update('expiryDate', value)
              }
              placeholder="YYYY-MM-DD"
              keyboardType="numbers-and-punctuation"
            />

            <View style={styles.row}>
              <View style={styles.half}>
                <CameraUpload
                  label="Licence Front"
                  photo={photos.licenceFront}
                  onCapture={() =>
                    takePhoto('licenceFront')
                  }
                />
              </View>

              <View style={styles.half}>
                <CameraUpload
                  label="Licence Back"
                  photo={photos.licenceBack}
                  onCapture={() =>
                    takePhoto('licenceBack')
                  }
                />
              </View>
            </View>
          </View>
        )}

        {/* STEP 3: VEHICLE */}

        {step === 3 && (
          <View>
            <Text style={styles.sectionTitle}>
              Vehicle Information
            </Text>

            <Text style={styles.label}>
              Vehicle Type *
            </Text>

            <TouchableOpacity
              style={styles.dropdown}
              onPress={() =>
                setShowVehicleTypes(!showVehicleTypes)
              }
            >
              <Text style={styles.dropdownText}>
                {form.vehicleType ||
                  'Select vehicle type'}
              </Text>

              <MaterialDesignIcons
                name="chevron-down"
                size={22}
                color={GREY}
              />
            </TouchableOpacity>

            {showVehicleTypes && (
              <View style={styles.options}>
                {['Car', 'Motorcycle'].map(type => (
                  <TouchableOpacity
                    key={type}
                    style={styles.option}
                    onPress={() => {
                      update('vehicleType', type);
                      setShowVehicleTypes(false);
                    }}
                  >
                    <Text style={styles.dropdownText}>
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <FormField
              label="Vehicle Year"
              value={form.year}
              onChangeText={value =>
                update('year', value)
              }
              placeholder="2024"
              keyboardType="number-pad"
            />

            <FormField
              label="Vehicle Make"
              value={form.make}
              onChangeText={value =>
                update('make', value)
              }
              placeholder="Toyota"
            />

            <FormField
              label="Vehicle Model"
              value={form.model}
              onChangeText={value =>
                update('model', value)
              }
              placeholder="Corolla"
            />

            <FormField
              label="Registration Number"
              value={form.registration}
              onChangeText={value =>
                update('registration', value)
              }
              placeholder="ABC-123"
            />

            <FormField
              label="Vehicle Color"
              value={form.color}
              onChangeText={value =>
                update('color', value)
              }
              placeholder="White"
            />

            <Text style={styles.sectionTitle}>
              Vehicle Documents
            </Text>

            <CameraUpload
              label="Vehicle Registration Document"
              photo={photos.vehicleDocument}
              onCapture={() =>
                takePhoto('vehicleDocument')
              }
            />

            <Text style={styles.sectionTitle}>
              Vehicle Photos
            </Text>

            <View style={styles.row}>
              <View style={styles.half}>
                <CameraUpload
                  label="Front View"
                  photo={photos.vehicleFront}
                  onCapture={() =>
                    takePhoto('vehicleFront')
                  }
                />
              </View>

              <View style={styles.half}>
                <CameraUpload
                  label="Rear View"
                  photo={photos.vehicleRear}
                  onCapture={() =>
                    takePhoto('vehicleRear')
                  }
                />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            (cameraBusy || submitting) &&
              styles.disabledButton,
          ]}
          disabled={cameraBusy || submitting}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>
            {submitting
              ? 'Completed'
              : step === 3
              ? 'Complete Demo Verification'
              : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  backButton: {
    width: 48,
    height: 48,
    marginLeft: 16,
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingSection: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: DARK,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: GREY,
    marginTop: 8,
  },
  stepper: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 12,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  stepCircle: {
    height: 28,
    width: 28,
    borderRadius: 14,
    backgroundColor: '#FFFEFC',
    borderWidth: 1,
    borderColor: '#DDD8D1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeCircle: {
    backgroundColor: '#FCECE2',
    borderColor: '#F2BD9F',
  },
  completedCircle: {
    backgroundColor: ORANGE,
    borderColor: ORANGE,
  },
  stepNumber: {
    fontSize: 13,
    color: '#6F6B66',
    fontWeight: '600',
  },
  activeStepNumber: {
    color: ORANGE,
  },
  stepLabel: {
    fontSize: 11,
    color: GREY,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 36,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: ORANGE,
    marginBottom: 20,
    marginTop: 6,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: GREY,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  half: {
    flex: 1,
    minWidth: 0,
  },
  uploadWrapper: {
    marginBottom: 20,
  },
  uploadBox: {
    minHeight: 112,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD8D1',
    backgroundColor: '#FFFEFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  uploadText: {
    color: ORANGE,
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 5,
  },
  uploadHint: {
    fontSize: 10,
    color: GREY,
    marginTop: 4,
  },
  preview: {
    height: 95,
    width: '100%',
    borderRadius: 6,
  },
  retakeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  retakeText: {
    color: ORANGE,
    fontSize: 12,
    fontWeight: '600',
  },
  dropdown: {
    height: 48,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dropdownText: {
    color: '#222222',
    fontSize: 15,
  },
  options: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 8,
    marginBottom: 16,
  },
  option: {
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: BORDER,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: BG,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },
  continueButton: {
    height: 48,
    backgroundColor: ORANGE,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
