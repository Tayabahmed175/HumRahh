import PersonalInformationScreen from './PersonalInformationScreen';
import EditPersonalInformationScreen from './EditPersonalInformationScreen';
import ContactInformationScreen from './ContactInformationScreen';
import ChangeEmailScreen from './ChangeEmailScreen';
import AddPhoneNumberScreen from './AddPhoneNumberScreen';
import EmergencyContactsScreen from './EmergencyContactsScreen';
import AddEmergencyContactScreen from './AddEmergencyContactScreen';
import EditEmergencyContactScreen from './EditEmergencyContactScreen';
import RiderPreferencesScreen from './RiderPreferencesScreen';
import RiderActivityRatingsScreen from './RiderActivityRatingsScreen';
import RiderRideHistoryScreen from './RiderRideHistoryScreen';
import SafetySecurityScreen from './SafetySecurityScreen';
import ChangePasswordScreen from './ChangePasswordScreen';
import AccountVerificationScreen from './AccountVerificationScreen';

export const riderAccountRoutes = [
  ['RiderPersonalInformation', PersonalInformationScreen],
  ['RiderEditPersonalInformation', EditPersonalInformationScreen],
  ['RiderContactInformation', ContactInformationScreen],
  ['RiderChangeEmail', ChangeEmailScreen],
  ['RiderAddPhoneNumber', AddPhoneNumberScreen],
  ['RiderEmergencyContacts', EmergencyContactsScreen],
  ['RiderAddEmergencyContact', AddEmergencyContactScreen],
  ['RiderEditEmergencyContact', EditEmergencyContactScreen],
  ['RiderPreferences', RiderPreferencesScreen],
  ['RiderActivityRatings', RiderActivityRatingsScreen],
  ['RiderRideHistory', RiderRideHistoryScreen],
  ['RiderSafetySecurity', SafetySecurityScreen],
  ['RiderChangePassword', ChangePasswordScreen],
  ['RiderAccountVerification', AccountVerificationScreen],
];
