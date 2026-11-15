import React, {
  createContext,
  useContext,
  useState,
} from 'react';

const Context = createContext(null);

const initial = {
  pickup: null,
  destination: null,
  stopovers: [],
  vehicle: null,
  selectedSeats: [],
  luggage: 'Small',
  departure: 'now',
  date: '',
  time: '',
  cost: '1050',
  visibility: 'Public',
  conversation: 'No preference',
  noSmoking: true,
  note: '',
  published: false,
  accepted: [],
  pendingRequest: true,
};

export function DriverRideProvider({ children }) {
  const [ride, setRide] = useState(initial);

  const patch = updates =>
    setRide(prev => ({
      ...prev,
      ...updates,
    }));

  const reset = () => setRide(initial);

  const acceptRider = rider =>
    setRide(prev => ({
      ...prev,
      pendingRequest: false,
      accepted: prev.accepted.some(r => r.id === rider.id)
        ? prev.accepted
        : [...prev.accepted, rider],
    }));

  return (
    <Context.Provider
      value={{
        ride,
        patch,
        reset,
        acceptRider,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useDriverRide() {
  const value = useContext(Context);

  if (!value) {
    throw new Error('DriverRideProvider is missing');
  }

  return value;
}