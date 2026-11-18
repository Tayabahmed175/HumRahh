
import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

import {
  DriverHeader,
  BottomCTA,
} from '../components/DriverUI';

import {C} from '../theme';

const orange = C.orange || '#E86A2A';
const grey = C.grey || '#6E6C68';
const dark = C.dark || '#161514';
const bg = C.bg || '#F8F6F2';
const border = C.border || '#E2DFDA';

const SAMPLE_VEHICLE = {
  id: 'demo-car',
  make: 'Toyota',
  model: 'Corolla',
  year: '2020',
  color: 'White',
  type: 'Car',
  registration: 'ABC-•••',
  capacity: '4',
  status: 'Under Review',
};

const DOCS = [
  {
    id: 'cnic-front',
    title: 'CNIC Front',
    group: 'IDENTITY DOCUMENTS',
  },
  {
    id: 'cnic-back',
    title: 'CNIC Back',
    group: 'IDENTITY DOCUMENTS',
  },
  {
    id: 'driver-photo',
    title: 'Driver Photograph',
    group: 'IDENTITY DOCUMENTS',
  },
  {
    id: 'licence-front',
    title: 'Driving Licence Front',
    group: 'DRIVING LICENCE',
  },
  {
    id: 'licence-back',
    title: 'Driving Licence Back',
    group: 'DRIVING LICENCE',
  },
  {
    id: 'vehicle-registration',
    title: 'Vehicle Registration',
    group: 'VEHICLE DOCUMENTS',
  },
];

const DataContext = createContext(null);

// Shared state for profile management screens

export function DriverProfileProvider({children}) {
  const [vehicles, setVehicles] = useState([SAMPLE_VEHICLE]);
  const [preferences, setPreferences] = useState(null);
  const [documentDrafts, setDocumentDrafts] = useState({});
  const [vehiclePhotos, setVehiclePhotos] = useState({});
  const [completedRides, setCompletedRides] = useState([]);

  const value = useMemo(
    () => ({
      vehicles,
      setVehicles,
      preferences,
      setPreferences,
      documentDrafts,
      setDocumentDrafts,
      vehiclePhotos,
      setVehiclePhotos,
      completedRides,
      setCompletedRides,
    }),
    [
      vehicles,
      preferences,
      documentDrafts,
      vehiclePhotos,
      completedRides,
    ]
  );

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

function useData() {
  const value = useContext(DataContext);

  if (!value) {
    throw new Error(
      'DriverProfileProvider is missing from App.js'
    );
  }

  return value;
}

function showBackendNotice() {
  Alert.alert(
    'Demo only',
    'Verification and uploads require the backend.'
  );
}

// Common screen layout

function Page({
  navigation,
  title,
  subtitle,
  children,
  button,
  buttonPress,
  disabled = false,
}) {
  return (
    <View style={st.page}>
      <DriverHeader navigation={navigation}/>

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={st.scroll}
        >
          <Text style={st.title}>{title}</Text>

          {!!subtitle && (
            <Text style={st.subtitle}>
              {subtitle}
            </Text>
          )}

          {children}
        </ScrollView>

        {!!button && (
          <BottomCTA
            label={button}
            onPress={buttonPress}
            disabled={disabled}
          />
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

function Panel({children, style}) {
  return (
    <View style={[st.panel, style]}>
      {children}
    </View>
  );
}

function Section({children}) {
  return <Text style={st.section}>{children}</Text>;
}

function Line({label, value, onPress, icon}) {
  const inner = (
    <>
      {!!icon && (
        <MaterialDesignIcons
          name={icon}
          color={orange}
          size={21}
          style={{marginRight: 10}}
        />
      )}

      <View style={{flex: 1}}>
        <Text style={st.lineLabel}>{label}</Text>

        {value != null && (
          <Text style={st.lineValue}>
            {String(value)}
          </Text>
        )}
      </View>

      {!!onPress && (
        <MaterialDesignIcons
          name="chevron-right"
          color={grey}
          size={22}
        />
      )}
    </>
  );

  return onPress ? (
    <TouchableOpacity style={st.line} onPress={onPress}>
      {inner}
    </TouchableOpacity>
  ) : (
    <View style={st.line}>
      {inner}
    </View>
  );
}

function Detail({label, value}) {
  return (
    <View style={st.detail}>
      <Text style={st.detailName}>
        {label.toUpperCase()}
      </Text>

      <Text style={st.detailValue}>
        {String(value)}
      </Text>
    </View>
  );
}

function Pill({children, kind = 'review'}) {
  return (
    <View
      style={[
        st.pill,
        kind === 'approved' && {
          backgroundColor: '#E7F6EA',
        },
      ]}
    >
      <Text
        style={[
          st.pillText,
          kind === 'approved' && {
            color: '#238049',
          },
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  multiline = false,
}) {
  return (
    <View style={st.field}>
      <Text style={st.fieldLabel}>{label}</Text>

      <TextInput
        style={[
          st.input,
          multiline && {
            minHeight: 85,
            textAlignVertical: 'top',
          },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9A958F"
        keyboardType={keyboardType}
        multiline={multiline}
      />
    </View>
  );
}

function Tile({icon, title, subtitle, onPress}) {
  return (
    <TouchableOpacity
      style={st.tile}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={st.tileIcon}>
        <MaterialDesignIcons
          name={icon}
          color={orange}
          size={23}
        />
      </View>

      <View style={{flex: 1}}>
        <Text style={st.tileTitle}>{title}</Text>

        <Text style={st.tileSubtitle}>
          {subtitle}
        </Text>
      </View>

      <MaterialDesignIcons
        name="chevron-right"
        color={grey}
        size={21}
      />
    </TouchableOpacity>
  );
}

function Empty({icon, title, subtitle}) {
  return (
    <Panel style={st.empty}>
      <MaterialDesignIcons
        name={icon}
        color={orange}
        size={38}
      />

      <Text style={st.emptyTitle}>{title}</Text>

      <Text style={st.emptySubtitle}>
        {subtitle}
      </Text>
    </Panel>
  );
}

function vehicleById(vehicles, id) {
  return (
    vehicles.find(item => item.id === id) ||
    vehicles[0]
  );
}

function selectedDoc(route) {
  return (
    DOCS.find(
      document => document.id === route.params?.documentId
    ) || DOCS[0]
  );
}

// ==========================================
// 1. DRIVER PROFILE
// ==========================================

export function DriverProfileScreen({navigation}) {
  return (
    <Page
      navigation={navigation}
      title="Profile"
      subtitle="Driver identity · display only"
    >
      <Panel>
        <View style={st.profileRow}>
          <View style={st.avatar}>
            <Text style={st.avatarText}>AK</Text>
          </View>

          <View style={{flex: 1}}>
            <Text style={st.profileName}>
              Ahmed Khan
            </Text>

            <Text style={st.profileSub}>
              ahmed.khan@example.com
            </Text>

            <Text style={st.profileSub}>
              Member since 2026
            </Text>
          </View>
        </View>

        <Pill>● DRIVER MODE</Pill>
      </Panel>

      <Panel>
        <Section>Driver Eligibility</Section>

        <Pill>◷ UNDER REVIEW</Pill>

        <Text style={st.body}>
          Driver documents under review
          {'\n'}
          Vehicle verification pending
        </Text>

        <Tile
          icon="shield-check-outline"
          title="View Verification Status"
          subtitle="See what has been submitted"
          onPress={() =>
            navigation.navigate('DriverVerificationStatus')
          }
        />
      </Panel>

      <Section>ACCOUNT SETTINGS</Section>

      <Tile
        icon="account-outline"
        title="Personal Information"
        subtitle="Full legal name and gender"
        onPress={() =>
          Alert.alert(
            'Profile',
            'Personal information editing requires backend integration.'
          )
        }
      />

      <Tile
        icon="contacts-outline"
        title="Contact Information"
        subtitle="Email, phone and emergency contacts"
        onPress={() =>
          Alert.alert(
            'Profile',
            'Contact information editing requires backend integration.'
          )
        }
      />

      <Tile
        icon="shield-account-outline"
        title="Driver Verification"
        subtitle="Identity and eligibility status"
        onPress={() =>
          navigation.navigate('DriverVerificationStatus')
        }
      />

      <Tile
        icon="file-document-outline"
        title="Documents & Licenses"
        subtitle="View submitted identity and licence documents"
        onPress={() =>
          navigation.navigate('DriverDocuments')
        }
      />

      <Tile
        icon="car-outline"
        title="My Vehicles"
        subtitle="Manage registered vehicles"
        onPress={() =>
          navigation.navigate('DriverMyVehicles')
        }
      />

      <Tile
        icon="tune-variant"
        title="Driving Preferences"
        subtitle="Optional trip settings"
        onPress={() =>
          navigation.navigate('DriverPreferences')
        }
      />

      <Tile
        icon="star-outline"
        title="Activity & Ratings"
        subtitle="Your reviews and driver statistics"
        onPress={() =>
          navigation.navigate('DriverActivityRatings')
        }
      />

      <Tile
        icon="history"
        title="Ride History"
        subtitle="Previous driving journeys"
        onPress={() =>
          navigation.navigate('DriverRideHistory')
        }
      />
    </Page>
  );
}

// ==========================================
// 2. DRIVER VERIFICATION STATUS
// ==========================================

export function DriverVerificationStatusScreen({
  navigation,
}) {
  return (
    <Page
      navigation={navigation}
      title="Driver Verification"
    >
      <Panel>
        <Section>Identity Verification</Section>

        <Pill>UNDER REVIEW</Pill>

        <Detail
          label="Submitted on"
          value="Date unavailable"
        />

        <Detail
          label="Document review"
          value="In progress"
        />

        <Text style={st.body}>
          Your identity details have been collected
          for review. No approval has been issued
          in this frontend demo.
        </Text>
      </Panel>

      <Panel>
        <Section>Vehicle Verification</Section>

        <Pill>UNDER REVIEW</Pill>

        <Detail
          label="Registered vehicles"
          value="Review pending"
        />

        <Detail
          label="Driver eligibility"
          value="Not approved"
        />
      </Panel>

      <Tile
        icon="file-document-outline"
        title="Documents & Licenses"
        subtitle="Check each document's review state"
        onPress={() =>
          navigation.navigate('DriverDocuments')
        }
      />

      <Tile
        icon="car-outline"
        title="My Vehicles"
        subtitle="Check your vehicle details"
        onPress={() =>
          navigation.navigate('DriverMyVehicles')
        }
      />
    </Page>
  );
}

// ==========================================
// 3. DOCUMENTS & LICENSES
// ==========================================

export function DriverDocumentsScreen({navigation}) {
  const groups = [
    'IDENTITY DOCUMENTS',
    'DRIVING LICENCE',
    'VEHICLE DOCUMENTS',
  ];

  return (
    <Page
      navigation={navigation}
      title="Documents & Licenses"
      subtitle="Check document status, expiry, and permitted replacements."
    >
      {groups.map(group => (
        <React.Fragment key={group}>
          <Section>{group}</Section>

          <Panel>
            {DOCS.filter(doc => doc.group === group).map(
              doc => (
                <Line
                  key={doc.id}
                  label={doc.title.toUpperCase()}
                  value="Under Review"
                  onPress={() =>
                    navigation.navigate(
                      'DriverDocumentDetails',
                      {documentId: doc.id}
                    )
                  }
                />
              )
            )}
          </Panel>
        </React.Fragment>
      ))}

      <Text style={st.hint}>
        Documents are sensitive. Preview remains
        protected until authorized access is implemented.
      </Text>
    </Page>
  );
}

// ==========================================
// 4. DOCUMENT DETAILS
// ==========================================

export function DriverDocumentDetailsScreen({
  navigation,
  route,
}) {
  const doc = selectedDoc(route);

  return (
    <Page
      navigation={navigation}
      title="Document Details"
      subtitle={`Selected document · ${doc.title}`}
    >
      <Panel>
        <Detail label="Document" value={doc.title}/>

        <Pill>UNDER REVIEW</Pill>

        <Detail
          label="Date submitted"
          value="Not available"
        />

        <Detail
          label="Expiry"
          value="Not available"
        />
      </Panel>

      <Tile
        icon="eye-off-outline"
        title="View Document Preview"
        subtitle="Protected document preview"
        onPress={() =>
          navigation.navigate('DriverDocumentPreview', {
            documentId: doc.id,
          })
        }
      />

      <Tile
        icon="upload-outline"
        title="Upload / Replace Document"
        subtitle="Only when corrections or renewal are permitted"
        onPress={() =>
          navigation.navigate('DriverDocumentUpload', {
            documentId: doc.id,
          })
        }
      />

      <Text style={st.hint}>
        Replacement submissions are restricted while
        verification remains under review.
      </Text>
    </Page>
  );
}

// ==========================================
// CAMERA / GALLERY HELPER
// ==========================================

async function chooseImage({
  camera = false,
  callback,
}) {
  try {
    const response = await (
      camera ? launchCamera : launchImageLibrary
    )({
      mediaType: 'photo',
      selectionLimit: 1,
      quality: 0.8,
      saveToPhotos: false,
    });

    if (response.didCancel) {
      return;
    }

    if (response.errorCode) {
      Alert.alert(
        'Photo unavailable',
        response.errorMessage || response.errorCode
      );
      return;
    }

    const file = response.assets?.[0];

    if (file?.uri) {
      callback(file);
    }
  } catch (error) {
    Alert.alert(
      'Photo unavailable',
      error.message || 'Unable to open camera or gallery'
    );
  }
}

function PhotoSelect({onSelect}) {
  function openOptions() {
    Alert.alert(
      'Choose Photo',
      'Select photo source',
      [
        {
          text: 'Camera',
          onPress: () =>
            chooseImage({
              camera: true,
              callback: onSelect,
            }),
        },
        {
          text: 'Gallery',
          onPress: () =>
            chooseImage({
              callback: onSelect,
            }),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  }

  return (
    <Tile
      icon="camera-outline"
      title="Choose Document Photo"
      subtitle="Camera or gallery · JPG / PNG"
      onPress={openOptions}
    />
  );
}

// ==========================================
// 5. UPLOAD / REPLACE DOCUMENT
// ==========================================

export function DriverDocumentUploadScreen({
  navigation,
  route,
}) {
  const doc = selectedDoc(route);

  const {
    documentDrafts,
    setDocumentDrafts,
  } = useData();

  const selected = documentDrafts[doc.id];

  // Backend approval is required before replacement.
  const canReplace = false;

  return (
    <Page
      navigation={navigation}
      title="Upload Document"
      subtitle="Replace only when corrections or renewal are permitted."
      button="Submit Replacement"
      disabled={!selected || !canReplace}
      buttonPress={showBackendNotice}
    >
      <Panel>
        <Detail label="Document" value={doc.title}/>
        <Pill>UNDER REVIEW</Pill>
      </Panel>

      <PhotoSelect
        onSelect={file =>
          setDocumentDrafts(previous => ({
            ...previous,
            [doc.id]: file,
          }))
        }
      />

      {!!selected && (
        <Panel>
          <Image
            source={{uri: selected.uri}}
            style={st.photoPreview}
            resizeMode="contain"
          />

          <Text style={st.body}>
            Photo selected locally. Not uploaded.
          </Text>
        </Panel>
      )}

      <Panel>
        <Text style={st.body}>
          Replacement is unavailable while this
          document remains under review.
          An authorized backend must explicitly
          allow changes.
        </Text>
      </Panel>
    </Page>
  );
}

// ==========================================
// 6. DOCUMENT PREVIEW
// ==========================================

export function DriverDocumentPreviewScreen({
  navigation,
  route,
}) {
  const doc = selectedDoc(route);

  return (
    <Page
      navigation={navigation}
      title="Document Preview"
      subtitle="Sensitive document access requires proper authorization."
      button="Back to Document Details"
      buttonPress={() => navigation.goBack()}
    >
      <Empty
        icon="shield-lock-outline"
        title="Document preview is protected"
        subtitle="The original sensitive document is not stored or displayed in this frontend demo."
      />

      <Panel>
        <Section>Image status</Section>

        <Text style={st.body}>
          Selected document: {doc.title} · Under Review
        </Text>
      </Panel>
    </Page>
  );
}

// ==========================================
// 7. MY VEHICLES
// ==========================================

export function DriverMyVehiclesScreen({navigation}) {
  const {vehicles} = useData();

  return (
    <Page
      navigation={navigation}
      title="My Vehicles"
      subtitle="Manage registered vehicles and their verification status."
      button="Add Vehicle"
      buttonPress={() =>
        navigation.navigate('DriverAddVehicle')
      }
    >
      {vehicles.length === 0 ? (
        <Empty
          icon="car-outline"
          title="No vehicles yet"
          subtitle="Add a vehicle to begin verification."
        />
      ) : (
        vehicles.map(vehicle => (
          <TouchableOpacity
            key={vehicle.id}
            onPress={() =>
              navigation.navigate(
                'DriverVehicleDetails',
                {vehicleId: vehicle.id}
              )
            }
          >
            <Panel>
              <Text style={st.vehicleTitle}>
                {vehicle.make} {vehicle.model}
              </Text>

              <Text style={st.subtitle}>
                {vehicle.year} · {vehicle.color} · {vehicle.type}
              </Text>

              <Detail
                label="Registration"
                value={vehicle.registration}
              />

              <Detail
                label="Passenger capacity"
                value={vehicle.capacity}
              />

              <Pill>
                {vehicle.status || 'Under Review'}
              </Pill>

              <Text style={st.actionLink}>
                View Vehicle Details →
              </Text>
            </Panel>
          </TouchableOpacity>
        ))
      )}
    </Page>
  );
}

// ==========================================
// 8. VEHICLE DETAILS
// ==========================================

export function DriverVehicleDetailsScreen({
  navigation,
  route,
}) {
  const {vehicles} = useData();
  const vehicle = vehicleById(
    vehicles,
    route.params?.vehicleId
  );

  if (!vehicle) {
    return (
      <Page
        navigation={navigation}
        title="Vehicle Details"
      >
        <Empty
          icon="car-off"
          title="Vehicle not found"
          subtitle="Return to My Vehicles."
        />
      </Page>
    );
  }

  const details = [
    ['Make', vehicle.make],
    ['Model', vehicle.model],
    ['Year', vehicle.year],
    ['Color', vehicle.color],
    ['Vehicle type', vehicle.type],
    ['Registration', vehicle.registration],
    ['Passenger capacity', vehicle.capacity],
  ];

  return (
    <Page
      navigation={navigation}
      title="Vehicle Details"
      subtitle={`${vehicle.make} ${vehicle.model} · registered vehicle`}
    >
      <Panel>
        <Section>Vehicle identification</Section>

        {details.map(([label, value]) => (
          <Detail
            key={label}
            label={label}
            value={value}
          />
        ))}
      </Panel>

      <Panel>
        <Section>Vehicle verification</Section>

        <Pill>
          {vehicle.status || 'Under Review'}
        </Pill>

        <Text style={st.body}>
          Changes to vehicle details may require
          another verification review.
        </Text>
      </Panel>

      <Tile
        icon="pencil-outline"
        title="Edit Vehicle"
        subtitle="Update registered vehicle information"
        onPress={() =>
          navigation.navigate('DriverEditVehicle', {
            vehicleId: vehicle.id,
          })
        }
      />

      <Tile
        icon="camera-outline"
        title="Vehicle Photos"
        subtitle="Front, rear and side views"
        onPress={() =>
          navigation.navigate('DriverVehiclePhotos', {
            vehicleId: vehicle.id,
          })
        }
      />
    </Page>
  );
}

// ==========================================
// 9 & 10. ADD / EDIT VEHICLE
// ==========================================

function VehicleForm({
  navigation,
  route,
  isEdit,
}) {
  const {
    vehicles,
    setVehicles,
  } = useData();

  const existing = isEdit
    ? vehicleById(vehicles, route.params?.vehicleId)
    : null;

  const [draft, setDraft] = useState(
    existing
      ? {...existing}
      : {
          make: '',
          model: '',
          year: '',
          color: '',
          type: 'Car',
          registration: '',
          capacity: '',
        }
  );

  function change(key, value) {
    setDraft(previous => ({
      ...previous,
      [key]: value,
    }));
  }

  const valid =
    draft.make.trim() &&
    draft.model.trim() &&
    /^\d{4}$/.test(draft.year) &&
    draft.color.trim() &&
    draft.registration.trim() &&
    /^[1-9]\d?$/.test(draft.capacity) &&
    Number(draft.year) >= 1980 &&
    Number(draft.year) <= new Date().getFullYear() + 1;

  function save() {
    if (!valid) {
      Alert.alert(
        'Check vehicle details',
        'Fill all fields. Enter a valid year and passenger capacity.'
      );
      return;
    }

    if (isEdit) {
      setVehicles(items =>
        items.map(vehicle =>
          vehicle.id === existing.id
            ? {...draft, status: 'Under Review'}
            : vehicle
        )
      );
    } else {
      setVehicles(items => [
        ...items,
        {
          ...draft,
          id: `local-${Date.now()}`,
          status: 'Under Review',
        },
      ]);
    }

    Alert.alert(
      'Saved locally',
      'Vehicle information has been saved for this session. Backend verification has not happened.',
      [
        {
          text: 'OK',
          onPress: () =>
            navigation.navigate('DriverMyVehicles'),
        },
      ]
    );
  }

  return (
    <Page
      navigation={navigation}
      title={isEdit ? 'Edit Vehicle' : 'Add Vehicle'}
      subtitle={
        isEdit
          ? 'Changes affecting verification may require a new review.'
          : 'Enter information for your new vehicle.'
      }
      button={isEdit ? 'Save Changes' : 'Add Vehicle'}
      buttonPress={save}
      disabled={!valid}
    >
      <Panel>
        <Section>
          {isEdit
            ? 'Edit registered vehicle'
            : 'New vehicle details'}
        </Section>

        <Field
          label="Make *"
          value={draft.make}
          onChangeText={value => change('make', value)}
          placeholder="Enter make"
        />

        <Field
          label="Model *"
          value={draft.model}
          onChangeText={value => change('model', value)}
          placeholder="Enter model"
        />

        <Field
          label="Year *"
          value={draft.year}
          onChangeText={value => change('year', value)}
          placeholder="2020"
          keyboardType="number-pad"
        />

        <Field
          label="Color *"
          value={draft.color}
          onChangeText={value => change('color', value)}
          placeholder="White"
        />

        <Field
          label="Vehicle type *"
          value={draft.type}
          onChangeText={value => change('type', value)}
          placeholder="Car"
        />

        <Field
          label="Registration number *"
          value={draft.registration}
          onChangeText={value => change('registration', value)}
          placeholder="Enter registration"
        />

        <Field
          label="Passenger capacity *"
          value={draft.capacity}
          onChangeText={value => change('capacity', value)}
          keyboardType="number-pad"
          placeholder="4"
        />
      </Panel>

      <Text style={st.hint}>
        Saved vehicle details are frontend demo
        data, not approved driver vehicles.
      </Text>
    </Page>
  );
}

export function DriverAddVehicleScreen(props) {
  return <VehicleForm {...props} isEdit={false}/>;
}

export function DriverEditVehicleScreen(props) {
  return <VehicleForm {...props} isEdit/>;
}

// ==========================================
// 11. VEHICLE PHOTOS
// ==========================================

export function DriverVehiclePhotosScreen({
  navigation,
  route,
}) {
  const {
    vehicles,
    vehiclePhotos,
    setVehiclePhotos,
  } = useData();

  const vehicle = vehicleById(
    vehicles,
    route.params?.vehicleId
  );

  const id = vehicle?.id || 'demo-car';
  const photos = vehiclePhotos[id] || {};

  function select(slot) {
    const savePhoto = file => {
      setVehiclePhotos(previous => ({
        ...previous,
        [id]: {
          ...(previous[id] || {}),
          [slot]: file,
        },
      }));
    };

    Alert.alert(
      'Choose Vehicle Photo',
      `Select ${slot} view`,
      [
        {
          text: 'Camera',
          onPress: () =>
            chooseImage({
              camera: true,
              callback: savePhoto,
            }),
        },
        {
          text: 'Gallery',
          onPress: () =>
            chooseImage({
              callback: savePhoto,
            }),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  }

  return (
    <Page
      navigation={navigation}
      title="Vehicle Photos"
      subtitle="Photos are local previews. They are not uploaded."
    >
      {['Front', 'Rear', 'Side'].map(slot => (
        <View key={slot}>
          <Tile
            icon="camera-outline"
            title={`${slot} view`}
            subtitle={
              photos[slot]
                ? 'Photo selected · Tap to replace'
                : 'Not uploaded · Tap to select photo'
            }
            onPress={() => select(slot)}
          />

          {!!photos[slot]?.uri && (
            <Image
              source={{uri: photos[slot].uri}}
              style={st.photoPreview}
              resizeMode="cover"
            />
          )}
        </View>
      ))}

      <Panel>
        <Text style={st.body}>
          Vehicle photos require secure authenticated
          upload and server-side verification
          before approval.
        </Text>
      </Panel>
    </Page>
  );
}

// ==========================================
// 12. DRIVING PREFERENCES
// ==========================================

export function DriverPreferencesScreen({
  navigation,
}) {
  const {preferences} = useData();

  return (
    <Page
      navigation={navigation}
      title="Driving Preferences"
      subtitle="Manage optional preferences that carry across your trips."
      button={
        preferences
          ? 'Edit Preferences'
          : 'Add Preferences'
      }
      buttonPress={() =>
        navigation.navigate('DriverEditPreferences')
      }
    >
      {preferences ? (
        <Panel>
          <Detail
            label="Detour tolerance"
            value={preferences.detour}
          />

          <Detail
            label="Luggage allowance"
            value={preferences.luggage}
          />

          <Detail
            label="Additional preferences"
            value={preferences.notes || 'None'}
          />
        </Panel>
      ) : (
        <Empty
          icon="tune-variant"
          title="No driving preferences configured."
          subtitle="Add your optional preferences to personalize driving."
        />
      )}

      <Panel>
        <Text style={st.body}>
          Preferences are optional. Your choices
          are stored only while the app remains open.
        </Text>
      </Panel>
    </Page>
  );
}

// ==========================================
// 13. EDIT DRIVING PREFERENCES
// ==========================================

export function DriverEditPreferencesScreen({
  navigation,
}) {
  const {
    preferences,
    setPreferences,
  } = useData();

  const [detour, setDetour] = useState(
    preferences?.detour || 'Up to 3 km'
  );

  const [luggage, setLuggage] = useState(
    preferences?.luggage || 'Small bags allowed'
  );

  const [notes, setNotes] = useState(
    preferences?.notes || ''
  );

  function savePreferences() {
    setPreferences({
      detour,
      luggage,
      notes,
    });

    navigation.goBack();
  }

  return (
    <Page
      navigation={navigation}
      title="Edit Driving Preferences"
      subtitle="Optional settings · edit at any time."
      button="Save Preferences"
      buttonPress={savePreferences}
    >
      <Panel>
        <Section>Preference form</Section>

        <Field
          label="Detour tolerance"
          value={detour}
          onChangeText={setDetour}
          placeholder="Up to 3 km"
        />

        <Field
          label="Luggage allowance"
          value={luggage}
          onChangeText={setLuggage}
          placeholder="Small bags allowed"
        />

        <Field
          label="Additional preferences"
          value={notes}
          onChangeText={setNotes}
          placeholder="Any additional notes"
          multiline
        />
      </Panel>
    </Page>
  );
}

// ==========================================
// 14. DRIVER ACTIVITY & RATINGS
// ==========================================

export function DriverActivityRatingsScreen({
  navigation,
}) {
  const {completedRides} = useData();

  return (
    <Page
      navigation={navigation}
      title="Driver Activity & Ratings"
      subtitle="Completed journeys and rider feedback."
    >
      <Panel>
        <Section>Driver overview</Section>

        <Detail
          label="Driver rating"
          value="Not rated yet"
        />

        <Detail
          label="Completed rides"
          value={String(completedRides.length)}
        />

        <Detail
          label="Rider reviews"
          value="No reviews yet"
        />
      </Panel>

      <Empty
        icon="star-outline"
        title="No ratings yet"
        subtitle="Verified ratings will appear after riders submit reviews to the backend."
      />

      <Tile
        icon="history"
        title="Ride History"
        subtitle="View previous driving journeys"
        onPress={() =>
          navigation.navigate('DriverRideHistory')
        }
      />
    </Page>
  );
}

// ==========================================
// 15. RIDE HISTORY
// ==========================================

export function DriverRideHistoryScreen({
  navigation,
}) {
  const {completedRides} = useData();

  return (
    <Page
      navigation={navigation}
      title="Ride History"
      subtitle="Your previous driving journeys."
    >
      {completedRides.length === 0 ? (
        <Empty
          icon="history"
          title="No completed rides yet"
          subtitle="Completed journeys will appear here once ride-history data is connected."
        />
      ) : (
        completedRides.map((ride, index) => (
          <Panel key={index}>
            <Text style={st.vehicleTitle}>
              {ride.route || 'Completed ride'}
            </Text>

            <Text style={st.subtitle}>
              {ride.date || 'Date unavailable'}
            </Text>
          </Panel>
        ))
      )}

      <Panel>
        <Section>Counting completed rides</Section>

        <Text style={st.body}>
          Only completed journeys should contribute
          to ride counts and history. Your current ride
          demo is not synchronized to a server.
        </Text>
      </Panel>
    </Page>
  );
}

// ==========================================
// COMMON STYLES
// ==========================================

const st = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: bg,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 21,
    paddingBottom: 34,
    gap: 13,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: dark,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 19,
    color: grey,
    marginTop: 2,
    marginBottom: 7,
  },
  panel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1EEEA',
    padding: 16,
    gap: 9,
  },
  section: {
    fontSize: 13,
    fontWeight: '800',
    color: dark,
    marginVertical: 4,
  },
  body: {
    fontSize: 12,
    lineHeight: 21,
    color: grey,
    marginTop: 4,
  },
  profileRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#FCECE2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: orange,
    fontWeight: '700',
    fontSize: 19,
  },
  profileName: {
    fontSize: 19,
    fontWeight: '800',
    color: dark,
  },
  profileSub: {
    color: grey,
    fontSize: 11,
    marginTop: 4,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF1E7',
    borderRadius: 50,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginVertical: 5,
  },
  pillText: {
    fontSize: 11,
    color: orange,
    fontWeight: '800',
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 53,
    borderBottomWidth: 0.5,
    borderBottomColor: border,
    paddingVertical: 8,
  },
  lineLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: dark,
  },
  lineValue: {
    fontSize: 12,
    color: grey,
    marginTop: 4,
  },
  detail: {
    paddingVertical: 9,
    borderBottomWidth: 0.5,
    borderBottomColor: border,
  },
  detailName: {
    fontSize: 10,
    fontWeight: '800',
    color: grey,
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: dark,
    marginTop: 6,
  },
  field: {
    gap: 7,
    marginTop: 9,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: dark,
  },
  input: {
    minHeight: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: border,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 13,
    color: dark,
    fontSize: 14,
  },
  tile: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderColor: '#F1EEEA',
    borderWidth: 1,
    padding: 14,
    minHeight: 72,
  },
  tileIcon: {
    width: 34,
    height: 34,
    backgroundColor: '#FFF1E7',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: dark,
  },
  tileSubtitle: {
    fontSize: 11,
    color: grey,
    marginTop: 4,
    lineHeight: 17,
  },
  empty: {
    minHeight: 175,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    paddingHorizontal: 23,
  },
  emptyTitle: {
    fontSize: 15,
    color: dark,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySubtitle: {
    color: grey,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
  },
  vehicleTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: dark,
  },
  actionLink: {
    fontSize: 13,
    fontWeight: '800',
    color: orange,
    marginTop: 6,
  },
  photoPreview: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginTop: 8,
    backgroundColor: '#EEEAE4',
  },
  hint: {
    fontSize: 11,
    lineHeight: 19,
    color: grey,
    paddingHorizontal: 4,
  },
});
