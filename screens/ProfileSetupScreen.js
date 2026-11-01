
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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

import HumRahHeader from '../components/HumRahHeader';

// Dropdown options
const genders = ['Male', 'Female', 'Other', 'Prefer not to say'];

const relationships = [
  'Parent',
  'Spouse',
  'Sibling',
  'Friend',
  'Relative',
  'Other',
];

// Validate Pakistani mobile numbers
function isValidPhone(value) {
  const cleaned = value.replace(/[\s-]/g, '');
  return /^(03\d{9}|\+923\d{9}|923\d{9})$/.test(cleaned);
}

// Validate email format
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function ProfileSetupScreen({ navigation, route }) {

  // Received from the previous signup steps
  const method = route.params?.method;
  const identifier = route.params?.identifier;

  const signedUpWithEmail = method === 'email';

  // Personal information states
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const [showGenderOptions, setShowGenderOptions] = useState(false);

  // At least one emergency contact is always present
  const [emergencyContacts, setEmergencyContacts] = useState([
    {
      id: 1,
      name: '',
      relationship: '',
      phone: '',
    },
  ]);

  // Tracks which relationship menu is open
  const [openRelationshipId, setOpenRelationshipId] = useState(null);

  // Generate IDs for new contacts
  const [nextContactId, setNextContactId] = useState(2);

  // Update any field of a particular emergency contact
  function updateContact(id, field, value) {
    setEmergencyContacts(previous =>
      previous.map(contact =>
        contact.id === id
          ? { ...contact, [field]: value }
          : contact
      )
    );
  }

  // Add another emergency contact
  function addEmergencyContact() {
    setEmergencyContacts(previous => [
      ...previous,
      {
        id: nextContactId,
        name: '',
        relationship: '',
        phone: '',
      },
    ]);

    setNextContactId(previous => previous + 1);
  }

  // Remove an emergency contact
  function removeEmergencyContact(id) {
    if (emergencyContacts.length === 1) {
      Alert.alert(
        'Emergency Contact Required',
        'You must add at least one emergency contact.'
      );
      return;
    }

    setEmergencyContacts(previous =>
      previous.filter(contact => contact.id !== id)
    );
  }

  // Validate the complete profile
  function handleCompleteProfile() {

    if (!method || !identifier) {
      Alert.alert(
        'Missing Signup Details',
        'Please restart the registration process.'
      );
      return;
    }

    if (!fullName.trim()) {
      Alert.alert('Required Field', 'Please enter your full name.');
      return;
    }

    if (!gender) {
      Alert.alert('Required Field', 'Please select your gender.');
      return;
    }

    if (signedUpWithEmail) {
      if (!isValidPhone(contactInfo)) {
        Alert.alert(
          'Invalid Phone',
          'Enter a valid Pakistani mobile number.'
        );
        return;
      }
    } else {
      if (!isValidEmail(contactInfo)) {
        Alert.alert(
          'Invalid Email',
          'Please enter a valid email address.'
        );
        return;
      }
    }

    if (emergencyContacts.length === 0) {
      Alert.alert(
        'Emergency Contact Required',
        'At least one emergency contact is required.'
      );
      return;
    }

    for (let i = 0; i < emergencyContacts.length; i++) {

      const contact = emergencyContacts[i];

      if (!contact.name.trim()) {
        Alert.alert(
          'Missing Contact Name',
          `Enter the name of emergency contact ${i + 1}.`
        );
        return;
      }

      if (!contact.relationship) {
        Alert.alert(
          'Missing Relationship',
          `Select the relationship for contact ${i + 1}.`
        );
        return;
      }

      if (!isValidPhone(contact.phone)) {
        Alert.alert(
          'Invalid Contact Phone',
          `Enter a valid phone number for contact ${i + 1}.`
        );
        return;
      }
    }

    // Prepared data for future ASP.NET Core API integration
    const profileData = {
      fullName: fullName.trim(),
      gender: gender,
      email: signedUpWithEmail
        ? identifier
        : contactInfo.trim(),
      phoneNumber: signedUpWithEmail
        ? contactInfo.trim()
        : identifier,
      emergencyContacts: emergencyContacts.map(contact => ({
        name: contact.name.trim(),
        relationship: contact.relationship,
        phoneNumber: contact.phone.trim(),
      })),
    };

    // Frontend validation only.
    // Do not log or submit private profile data until
    // the backend registration flow is implemented.
 navigation.navigate('ChooseMode');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <StatusBar
        backgroundColor="#F8F6F2"
        barStyle="dark-content"
      />

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <MaterialDesignIcons
          name="arrow-left"
          size={24}
          color="#222222"
        />
      </TouchableOpacity>

      {/* Reusable HumRah Logo */}
      <HumRahHeader />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >

        {/* Profile Heading */}
        <View style={styles.headingSection}>
          <Text style={styles.heading}>
            Tell us about yourself
          </Text>

          <Text style={styles.subtitle}>
            Complete your profile
          </Text>
        </View>

        {/* Full Name */}
        <Text style={styles.label}>
          FULL LEGAL NAME *
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your full legal name"
          placeholderTextColor="#6E6C68"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />

        {/* Gender */}
        <Text style={styles.label}>
          GENDER *
        </Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowGenderOptions(!showGenderOptions)}
        >
          <Text
            style={[
              styles.dropdownText,
              !gender && styles.placeholder,
            ]}
          >
            {gender || 'Select your gender'}
          </Text>

          <MaterialDesignIcons
            name="chevron-down"
            size={22}
            color="#6E6C68"
          />
        </TouchableOpacity>

        {showGenderOptions && (
          <View style={styles.optionsContainer}>
            {genders.map(item => (
              <TouchableOpacity
                key={item}
                style={styles.option}
                onPress={() => {
                  setGender(item);
                  setShowGenderOptions(false);
                }}
              >
                <Text style={styles.optionText}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Conditional Personal Contact Field */}
        <Text style={styles.label}>
          {signedUpWithEmail
            ? 'PHONE NUMBER *'
            : 'EMAIL ADDRESS *'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder={
            signedUpWithEmail
              ? '+92 3XX XXXXXXX'
              : 'name@example.com'
          }
          placeholderTextColor="#6E6C68"
          keyboardType={
            signedUpWithEmail
              ? 'phone-pad'
              : 'email-address'
          }
          autoCapitalize="none"
          autoCorrect={false}
          value={contactInfo}
          onChangeText={setContactInfo}
        />

        {/* Emergency Contacts Heading */}
        <Text style={styles.sectionHeading}>
          Emergency contact
        </Text>

        <Text style={styles.sectionDescription}>
          Add someone we can contact or share important
          ride information with. At least one contact
          is required.
        </Text>

        {/* Dynamic Emergency Contact List */}
        {emergencyContacts.map((contact, index) => (

          <View
            key={contact.id}
            style={styles.contactCard}
          >

            <View style={styles.contactTitleRow}>
              <Text style={styles.contactTitle}>
                Emergency Contact {index + 1}
                {index === 0 ? ' (Primary)' : ''}
              </Text>

              {emergencyContacts.length > 1 && (
                <TouchableOpacity
                  onPress={() =>
                    removeEmergencyContact(contact.id)
                  }
                >
                  <MaterialDesignIcons
                    name="trash-can-outline"
                    size={22}
                    color="#D64545"
                  />
                </TouchableOpacity>
              )}
            </View>

            {/* Contact Name */}
            <Text style={styles.label}>
              CONTACT NAME *
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter contact name"
              placeholderTextColor="#6E6C68"
              autoCapitalize="words"
              value={contact.name}
              onChangeText={value =>
                updateContact(contact.id, 'name', value)
              }
            />

            {/* Relationship */}
            <Text style={styles.label}>
              RELATIONSHIP *
            </Text>

            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => {
                setOpenRelationshipId(
                  openRelationshipId === contact.id
                    ? null
                    : contact.id
                );
              }}
            >
              <Text
                style={[
                  styles.dropdownText,
                  !contact.relationship && styles.placeholder,
                ]}
              >
                {contact.relationship || 'Select relationship'}
              </Text>

              <MaterialDesignIcons
                name="chevron-down"
                size={22}
                color="#6E6C68"
              />
            </TouchableOpacity>

            {openRelationshipId === contact.id && (
              <View style={styles.optionsContainer}>
                {relationships.map(item => (
                  <TouchableOpacity
                    key={item}
                    style={styles.option}
                    onPress={() => {
                      updateContact(
                        contact.id,
                        'relationship',
                        item
                      );
                      setOpenRelationshipId(null);
                    }}
                  >
                    <Text style={styles.optionText}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Emergency Phone Number */}
            <Text style={styles.label}>
              PHONE NUMBER *
            </Text>

            <TextInput
              style={styles.input}
              placeholder="+92 3XX XXXXXXX"
              placeholderTextColor="#6E6C68"
              keyboardType="phone-pad"
              value={contact.phone}
              onChangeText={value =>
                updateContact(contact.id, 'phone', value)
              }
            />

          </View>
        ))}

        {/* Add More Contacts */}
        <TouchableOpacity
          style={styles.addContactButton}
          onPress={addEmergencyContact}
        >
          <MaterialDesignIcons
            name="plus-circle-outline"
            size={22}
            color="#E86A2A"
          />

          <Text style={styles.addContactText}>
            Add Another Emergency Contact
          </Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.completeButton}
          onPress={handleCompleteProfile}
        >
          <Text style={styles.completeButtonText}>
            Complete Profile
          </Text>
        </TouchableOpacity>
      </View>

    </KeyboardAvoidingView>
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
  

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },

  headingSection: {
    marginTop: 18,
    marginBottom: 26,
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
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6C68',
    marginBottom: 8,
  },

  input: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
    marginBottom: 24,
  },

  dropdown: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontSize: 15,
    color: '#222222',
  },

  placeholder: {
    color: '#6E6C68',
  },

  optionsContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2DFDA',
    borderRadius: 8,
    marginTop: -18,
    marginBottom: 24,
    overflow: 'hidden',
  },

  option: {
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E2DFDA',
  },

  optionText: {
    color: '#222222',
    fontSize: 15,
  },

  sectionHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#161514',
    marginTop: 4,
    marginBottom: 10,
  },

  sectionDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6E6C68',
    marginBottom: 20,
  },

  contactCard: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#FFFEFC',
    borderWidth: 1,
    borderColor: '#DDD8D1',
    borderRadius: 10,
  },

  contactTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  contactTitle: {
    fontSize: 15,
    color: '#161514',
    fontWeight: 'bold',
  },

  addContactButton: {
    height: 52,
    backgroundColor: '#FFFDFC',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E86A2A',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 8,
  },

  addContactText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E86A2A',
  },

  bottomSection: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#E2DFDA',
    backgroundColor: '#F8F6F2',
  },

  completeButton: {
    height: 48,
    backgroundColor: '#E86A2A',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  completeButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

});

export default ProfileSetupScreen;
