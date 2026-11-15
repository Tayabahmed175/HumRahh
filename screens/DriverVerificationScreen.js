
import React, { useState } from 'react';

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

import {
  launchCamera,
} from 'react-native-image-picker';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import HumRahHeader from '../components/HumRahHeader';

const ORANGE = '#E86A2A';
const BG = '#F8F6F2';
const BORDER = '#E2DFDA';

// Reusable input component.
// Defined outside the screen to avoid keyboard focus problems.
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

// Reusable camera upload component.
function CameraUpload({ label, photo, onCapture }) {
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
              source={{ uri: photo.uri }}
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

function DriverVerificationScreen({ navigation }) {
  const [step, setStep] = useState(1);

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

  const [photos, setPhotos] = useState({});
  const [showVehicleTypes, setShowVehicleTypes] = useState(false);
  const [cameraBusy, setCameraBusy] = useState(false);

  function update(field, value) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  }

  // Launch native phone camera.
  async function takePhoto(key) {
    if (cameraBusy) return;

    setCameraBusy(true);

    try {
      const response = await launchCamera({
        mediaType: 'photo',
        cameraType: key === 'driverPhoto' ? 'front' : 'back',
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
            'Unable to open camera. Check camera permissions.'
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
        'Could not capture a photo. Please try again.'
      );
    } finally {
      setCameraBusy(false);
    }
  }

  // Back arrow returns to previous step first.
  function handleBack() {
    if (step > 1) {
      setStep(previous => previous - 1);
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('ChooseMode');
    }
  }

  function isValidExpiry(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const expiry = new Date(value + 'T00:00:00');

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
    // STEP 1: Identity
    if (step === 1) {
      const cnicDigits = form.cnic.replace(/\D/g, '');

      if (cnicDigits.length !== 13) {
        Alert.alert(
          'Invalid CNIC',
          'Please enter your 13-digit CNIC number.'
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
          'Take photos of your CNIC front, CNIC back and yourself.'
        );
        return;
      }

      setStep(2);
      return;
    }

    // STEP 2: Driving licence
    if (step === 2) {
      if (!form.licenceNumber.trim()) {
        Alert.alert(
          'Required',
          'Enter your driving licence number.'
        );
        return;
      }

      if (!isValidExpiry(form.expiryDate)) {
        Alert.alert(
          'Invalid Date',
          'Enter a future expiry date in YYYY-MM-DD format.'
        );
        return;
      }

      if (!photos.licenceFront || !photos.licenceBack) {
        Alert.alert(
          'Missing Photos',
          'Take photos of both sides of your driving licence.'
        );
        return;
      }

      setStep(3);
      return;
    }

    // STEP 3: Vehicle
    const vehicleFields = [
      'vehicleType',
      'year',
      'make',
      'model',
      'registration',
      'color',
    ];

    if (
      vehicleFields.some(
        field => !String(form[field]).trim()
      )
    ) {
      Alert.alert(
        'Required',
        'Please complete all vehicle information.'
      );
      return;
    }

    const vehicleYear = Number(form.year);
    const currentYear = new Date().getFullYear();

    if (
      !/^\d{4}$/.test(form.year) ||
      vehicleYear < 1900 ||
      vehicleYear > currentYear + 1
    ) {
      Alert.alert(
        'Invalid Year',
        'Please enter a valid vehicle year.'
      );
      return;
    }

    if (
      !photos.vehicleDocument ||
      !photos.vehicleFront ||
      !photos.vehicleRear
    ) {
      Alert.alert(
        'Missing Photos',
        'Take photos of the registration document and vehicle front/rear.'
      );
      return;
    }

    // Frontend is complete, but no backend verification yet.
// All three verification steps completed.
// Frontend demonstration only; backend approval is pending.

Alert.alert(
  'Verification Form Complete',
  'Your identity, driving licence and vehicle information have been collected. You can now access Driver Home while verification is pending.',
  [
    {
      text: 'Go to Driver Home',
      onPress: () => {
        navigation.replace('DriverHome');
      },
    },
  ]
);
  }

  const stepNames = ['Identity', 'Documents', 'Vehicle'];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar
        backgroundColor={BG}
        barStyle="dark-content"
      />

      {/* Large, clickable back arrow */}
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
          Verify your identity, driving licence and
          vehicle before offering rides.
        </Text>
      </View>

      {/* Three-Step Progress Indicator */}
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
      >

        {/* STEP 1: IDENTITY */}
        {step === 1 && (
          <View>
            <Text style={styles.sectionTitle}>Identity</Text>

            <FormField
              label="CNIC Number"
              value={form.cnic}
              onChangeText={value => update('cnic', value)}
              placeholder="12345-1234567-1"
              keyboardType="number-pad"
            />

            <View style={styles.row}>
              <View style={styles.half}>
                <CameraUpload
                  label="CNIC Front"
                  photo={photos.cnicFront}
                  onCapture={() => takePhoto('cnicFront')}
                />
              </View>

              <View style={styles.half}>
                <CameraUpload
                  label="CNIC Back"
                  photo={photos.cnicBack}
                  onCapture={() => takePhoto('cnicBack')}
                />
              </View>
            </View>

            <CameraUpload
              label="Driver Picture"
              photo={photos.driverPhoto}
              onCapture={() => takePhoto('driverPhoto')}
            />
          </View>
        )}

        {/* STEP 2: DOCUMENTS */}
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
              placeholder="Enter your licence number"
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
                  onCapture={() => takePhoto('licenceFront')}
                />
              </View>

              <View style={styles.half}>
                <CameraUpload
                  label="Licence Back"
                  photo={photos.licenceBack}
                  onCapture={() => takePhoto('licenceBack')}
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

            <Text style={styles.label}>Vehicle Type *</Text>

            <TouchableOpacity
              style={styles.dropdown}
              onPress={() =>
                setShowVehicleTypes(!showVehicleTypes)
              }
            >
              <Text style={styles.dropdownText}>
                {form.vehicleType || 'Select vehicle type'}
              </Text>

              <MaterialDesignIcons
                name="chevron-down"
                size={22}
                color="#6E6C68"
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
              onChangeText={value => update('year', value)}
              placeholder="2024"
              keyboardType="number-pad"
            />

            <FormField
              label="Vehicle Make"
              value={form.make}
              onChangeText={value => update('make', value)}
              placeholder="Toyota"
            />

            <FormField
              label="Vehicle Model"
              value={form.model}
              onChangeText={value => update('model', value)}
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
              onChangeText={value => update('color', value)}
              placeholder="White"
            />

            <Text style={styles.sectionTitle}>
              Vehicle Documents
            </Text>

            <CameraUpload
              label="Vehicle Registration Document"
              photo={photos.vehicleDocument}
              onCapture={() => takePhoto('vehicleDocument')}
            />

            <Text style={styles.sectionTitle}>
              Vehicle Photos
            </Text>

            <View style={styles.row}>
              <View style={styles.half}>
                <CameraUpload
                  label="Front View"
                  photo={photos.vehicleFront}
                  onCapture={() => takePhoto('vehicleFront')}
                />
              </View>

              <View style={styles.half}>
                <CameraUpload
                  label="Rear View"
                  photo={photos.vehicleRear}
                  onCapture={() => takePhoto('vehicleRear')}
                />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            cameraBusy && styles.disabledButton,
          ]}
          disabled={cameraBusy}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>
            {step === 3
              ? 'Submit for Verification'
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
    color: '#161514',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6E6C68',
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
    color: '#6E6C68',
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
    color: '#6E6C68',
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
    color: '#6E6C68',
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

export default DriverVerificationScreen;