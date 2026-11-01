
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
import { pick, types } from '@react-native-documents/picker';

import HumRahHeader from '../components/HumRahHeader';

const ORANGE = '#E86A2A';
const BG = '#F8F6F2';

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

  const [uploads, setUploads] = useState({});
  const [vehicleTypeOpen, setVehicleTypeOpen] = useState(false);

  function update(field, value) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  }

  async function selectFile(key) {
    try {
      const result = await pick({
        type: [types.images, types.pdf],
        allowMultiSelection: false,
      });

      if (!result || result.length === 0) {
        return;
      }

      const file = result[0];

      setUploads(previous => ({
        ...previous,
        [key]: {
          uri: file.uri,
          name: file.name,
          type: file.type,
          size: file.size,
        },
      }));
    } catch (error) {
      // Closing the picker should not break registration.
      if (
        error?.code === 'OPERATION_CANCELED' ||
        error?.code === 'DOCUMENT_PICKER_CANCELED'
      ) {
        return;
      }

      Alert.alert(
        'File selection',
        'No file was selected. Please try again.'
      );
    }
  }

  // Go to the previous verification step.
  // From step 1, return to Choose Mode.
  function handleBack() {
    if (step > 1) {
      setStep(previous => previous - 1);
    } else {
      navigation.goBack();
    }
  }

  function handleContinue() {
    if (step === 1) {
      const cnicDigits = form.cnic.replace(/\D/g, '');

      if (cnicDigits.length !== 13) {
        Alert.alert(
          'Invalid CNIC',
          'Enter a valid 13-digit CNIC number.'
        );
        return;
      }

      if (
        !uploads.cnicFront ||
        !uploads.cnicBack ||
        !uploads.driverPhoto
      ) {
        Alert.alert(
          'Missing Files',
          'Select CNIC front, CNIC back and driver picture.'
        );
        return;
      }

      setStep(2);
      return;
    }

    if (step === 2) {
      if (!form.licenceNumber.trim()) {
        Alert.alert(
          'Required Field',
          'Enter your driving licence number.'
        );
        return;
      }

      const date = new Date(form.expiryDate + 'T00:00:00');

      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(form.expiryDate) ||
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== form.expiryDate ||
        date <= new Date(new Date().toDateString())
      ) {
        Alert.alert(
          'Invalid Expiry Date',
          'Enter a future licence expiry date as YYYY-MM-DD.'
        );
        return;
      }

      if (!uploads.licenceFront || !uploads.licenceBack) {
        Alert.alert(
          'Missing Files',
          'Select both sides of your driving licence.'
        );
        return;
      }

      setStep(3);
      return;
    }

    // Step 3: Vehicle
    const fields = [
      'vehicleType',
      'year',
      'make',
      'model',
      'registration',
      'color',
    ];

    const hasMissingField = fields.some(
      field => !String(form[field]).trim()
    );

    if (hasMissingField) {
      Alert.alert(
        'Required Fields',
        'Please complete all vehicle details.'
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
        'Enter a valid vehicle manufacturing year.'
      );
      return;
    }

    const requiredFiles = [
      'vehicleDocument',
      'vehicleFront',
      'vehicleRear',
    ];

    if (requiredFiles.some(key => !uploads[key])) {
      Alert.alert(
        'Missing Vehicle Files',
        'Select the registration document and vehicle front/rear photos.'
      );
      return;
    }

    Alert.alert(
      'Information Collected',
      'Driver details and files have passed basic frontend checks. Identity, licence and vehicle verification are still pending backend review.'
    );
  }

  function Field({
    label,
    field,
    placeholder,
    keyboardType = 'default',
  }) {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label} *</Text>

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#888580"
          keyboardType={keyboardType}
          autoCapitalize="none"
          value={form[field]}
          onChangeText={value => update(field, value)}
        />
      </View>
    );
  }

  function UploadField({ label, fileKey }) {
    const selected = uploads[fileKey];

    return (
      <View style={styles.uploadWrapper}>
        <Text style={styles.label}>{label} *</Text>

        <TouchableOpacity
          style={styles.uploadButton}
          onPress={() => selectFile(fileKey)}
        >
          <MaterialDesignIcons
            name={selected ? 'check-circle-outline' : 'upload-outline'}
            size={24}
            color={selected ? '#27804B' : ORANGE}
          />

          <View style={styles.uploadTextWrapper}>
            <Text
              style={styles.uploadTitle}
              numberOfLines={1}
            >
              {selected ? selected.name : 'Upload'}
            </Text>

            <Text style={styles.uploadHint}>
              {selected ? 'Tap to replace file' : 'JPG, PNG or PDF'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  const stepNames = ['Identity', 'Documents', 'Vehicle'];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={BG}
        barStyle="dark-content"
      />

      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBack}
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
          We need a few details to verify you and your
          vehicle before you can offer rides.
        </Text>
      </View>

      {/* Three-step indicator */}
      <View style={styles.stepper}>
        {stepNames.map((name, index) => {
          const stepNumber = index + 1;
          const active = step === stepNumber;
          const completed = step > stepNumber;

          return (
            <View style={styles.stepItem} key={name}>
              <View style={[
                styles.stepCircle,
                (active || completed) && styles.activeCircle,
              ]}>
                {completed ? (
                  <MaterialDesignIcons
                    name="check"
                    size={16}
                    color="#FFFFFF"
                  />
                ) : (
                  <Text style={[
                    styles.stepNumber,
                    active && styles.activeStepNumber,
                  ]}>
                    {stepNumber}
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
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Step 1: Identity */}
        {step === 1 && (
          <View>
            <Text style={styles.sectionTitle}>Identity</Text>

            <Field
              label="CNIC Number"
              field="cnic"
              placeholder="12345-1234567-1"
              keyboardType="number-pad"
            />

            <View style={styles.twoColumns}>
              <View style={styles.half}>
                <UploadField
                  label="CNIC Front"
                  fileKey="cnicFront"
                />
              </View>

              <View style={styles.half}>
                <UploadField
                  label="CNIC Back"
                  fileKey="cnicBack"
                />
              </View>
            </View>

            <UploadField
              label="Driver Picture"
              fileKey="driverPhoto"
            />
          </View>
        )}

        {/* Step 2: Documents */}
        {step === 2 && (
          <View>
            <Text style={styles.sectionTitle}>
              Document Verification
            </Text>

            <Field
              label="Licence Number"
              field="licenceNumber"
              placeholder="Enter your driving licence number"
            />

            <Field
              label="Licence Expiry Date"
              field="expiryDate"
              placeholder="YYYY-MM-DD"
              keyboardType="numbers-and-punctuation"
            />

            <View style={styles.twoColumns}>
              <View style={styles.half}>
                <UploadField
                  label="Licence Front"
                  fileKey="licenceFront"
                />
              </View>

              <View style={styles.half}>
                <UploadField
                  label="Licence Back"
                  fileKey="licenceBack"
                />
              </View>
            </View>
          </View>
        )}

        {/* Step 3: Vehicle */}
        {step === 3 && (
          <View>
            <Text style={styles.sectionTitle}>
              Vehicle Information
            </Text>

            <Text style={styles.label}>VEHICLE TYPE *</Text>

            <TouchableOpacity
              style={styles.dropdown}
              onPress={() =>
                setVehicleTypeOpen(!vehicleTypeOpen)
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

            {vehicleTypeOpen && (
              <View style={styles.options}>
                {['Car', 'Motorcycle'].map(type => (
                  <TouchableOpacity
                    key={type}
                    style={styles.option}
                    onPress={() => {
                      update('vehicleType', type);
                      setVehicleTypeOpen(false);
                    }}
                  >
                    <Text style={styles.optionText}>
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Field
              label="Vehicle Year"
              field="year"
              placeholder="2024"
              keyboardType="number-pad"
            />

            <Field
              label="Vehicle Make"
              field="make"
              placeholder="e.g. Toyota"
            />

            <Field
              label="Vehicle Model"
              field="model"
              placeholder="e.g. Corolla"
            />

            <Field
              label="Registration Number"
              field="registration"
              placeholder="e.g. ABC-123"
            />

            <Field
              label="Vehicle Color"
              field="color"
              placeholder="e.g. White"
            />

            <Text style={styles.sectionTitle}>
              Vehicle Documents
            </Text>

            <UploadField
              label="Vehicle Registration Document"
              fileKey="vehicleDocument"
            />

            <Text style={styles.sectionTitle}>
              Vehicle Photos
            </Text>

            <View style={styles.twoColumns}>
              <View style={styles.half}>
                <UploadField
                  label="Front View"
                  fileKey="vehicleFront"
                />
              </View>

              <View style={styles.half}>
                <UploadField
                  label="Rear View"
                  fileKey="vehicleRear"
                />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Fixed Continue Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>
            {step === 3
              ? 'Submit for Verification'
              : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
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
  marginTop: 16,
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
    marginTop: 8,
    fontSize: 14,
    color: '#6E6C68',
    lineHeight: 20,
  },
  stepper: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 24,
    paddingBottom: 12,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDD8D1',
    backgroundColor: '#FFFEFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeCircle: {
    backgroundColor: ORANGE,
    borderColor: ORANGE,
  },
  stepNumber: {
    fontSize: 13,
    color: '#6E6C68',
    fontWeight: '600',
  },
  activeStepNumber: {
    color: '#FFFFFF',
  },
  stepLabel: {
    fontSize: 11,
    color: '#6E6C68',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    color: ORANGE,
    fontWeight: 'bold',
    marginBottom: 18,
    marginTop: 8,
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
    borderWidth: 1,
    borderColor: '#E2DFDA',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    color: '#222222',
    fontSize: 15,
  },
  twoColumns: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  half: {
    flex: 1,
    minWidth: 0,
  },
  uploadWrapper: {
    marginBottom: 16,
  },
  uploadButton: {
    height: 72,
    borderWidth: 1,
    borderColor: '#DDD8D1',
    backgroundColor: '#FFFEFC',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 8,
  },
  uploadTextWrapper: {
    flex: 1,
  },
  uploadTitle: {
    color: '#6E6C68',
    fontSize: 12,
    fontWeight: '600',
  },
  uploadHint: {
    color: '#6E6C68',
    fontSize: 10,
    marginTop: 5,
  },
  dropdown: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dropdownText: {
    color: '#222222',
    fontSize: 15,
  },
  options: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    marginBottom: 16,
  },
  option: {
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E2DFDA',
  },
  optionText: {
    color: '#222222',
    fontSize: 15,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E2DFDA',
    backgroundColor: BG,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  continueButton: {
    backgroundColor: ORANGE,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default DriverVerificationScreen;
