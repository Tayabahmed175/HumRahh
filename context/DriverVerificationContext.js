
import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

const DriverVerificationContext = createContext(null);

export function DriverVerificationProvider({children}) {
  const [identityStatus, setIdentityStatus] =
    useState('not_submitted');

  const [vehicleStatus, setVehicleStatus] =
    useState('not_submitted');

  const [demoVerified, setDemoVerified] =
    useState(false);

  const [vehicleInfo, setVehicleInfo] =
    useState(null);

  // The following represents real server approval.
  const isApproved =
    identityStatus === 'approved' &&
    vehicleStatus === 'approved';

  // Demo verification is explicitly separate.
  // This allows testing the frontend ride flow.
  const isVerified = demoVerified || isApproved;

  const hasSubmitted =
    identityStatus !== 'not_submitted' ||
    vehicleStatus !== 'not_submitted';

  function submitVerification(details = {}) {
    // Keep only non-sensitive vehicle details
    // in global frontend state.
    setVehicleInfo({
      vehicleType: details.vehicleType || '',
      vehicleYear: details.vehicleYear || '',
      vehicleMake: details.vehicleMake || '',
      vehicleModel: details.vehicleModel || '',
      vehicleColor: details.vehicleColor || '',
    });

    // Simulate that the form has been completed.
    setIdentityStatus('under_review');
    setVehicleStatus('under_review');

    // Allow ride creation for the FYP demo only.
    setDemoVerified(true);
  }

  function applyServerStatus(status) {
    const allowedStatuses = [
      'not_submitted',
      'under_review',
      'approved',
      'rejected',
    ];

    if (
      !allowedStatuses.includes(status?.identityStatus) ||
      !allowedStatuses.includes(status?.vehicleStatus)
    ) {
      return;
    }

    setIdentityStatus(status.identityStatus);
    setVehicleStatus(status.vehicleStatus);

    // Do not use demo approval when connected
    // to real verification services.
    setDemoVerified(false);
  }

  function resetVerification() {
    setIdentityStatus('not_submitted');
    setVehicleStatus('not_submitted');
    setDemoVerified(false);
    setVehicleInfo(null);
  }

  const value = useMemo(
    () => ({
      identityStatus,
      vehicleStatus,
      demoVerified,
      isVerified,
      isApproved,
      hasSubmitted,
      vehicleInfo,
      submitVerification,
      applyServerStatus,
      resetVerification,
    }),
    [
      identityStatus,
      vehicleStatus,
      demoVerified,
      isVerified,
      isApproved,
      hasSubmitted,
      vehicleInfo,
    ],
  );

  return (
    <DriverVerificationContext.Provider value={value}>
      {children}
    </DriverVerificationContext.Provider>
  );
}

export function useDriverVerification() {
  const context = useContext(DriverVerificationContext);

  if (!context) {
    throw new Error(
      'DriverVerificationProvider is missing from App.js',
    );
  }

  return context;
}
