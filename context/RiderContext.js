import React, { createContext, useContext, useState } from 'react';
export const HOME = { id: 'home', name: 'Home', detail: 'Satellite Town, Rawalpindi', coords: [73.065, 33.644] };
export const CURRENT = { id: 'current', name: 'Current location (Grand Avenue)', coords: [73.0479, 33.5651] }; // Figma sample, not GPS
export const SADDAR = { id: 'saddar', name: 'Saddar', coords: [73.054, 33.596] };
export const BLUE = { id: 'blue', name: 'Blue Area, Islamabad', coords: [73.069, 33.716] };
export const BIIT = { id: 'biit', name: 'Bahria Institute of Information Technology (BIIT)', detail: 'Rawalpindi', coords: [73.08, 33.64] };
export const RIDES = [
    { id: 'ahmed', name: 'Ahmed Khan', initials: 'AK', rating: '4.8', car: 'Toyota Corolla', color: 'White', plate: 'ABC-123', departure: '8:30 PM', pickupTime: '8:35 PM', pickup: 'Saddar', distance: '0.4 km', dropoff: 'Blue Area', seats: 2, match: 92, price: 250, available: ['Rear Left', 'Rear Right'] },
    { id: 'bilal', name: 'Bilal Ahmed', initials: 'BA', rating: '4.9', car: 'Honda City', color: 'Silver', plate: 'XYZ-456', departure: '8:45 PM', pickupTime: '8:50 PM', pickup: 'Committee Chowk', distance: '0.8 km', dropoff: 'G-9 Markaz', seats: 3, match: 88, price: 220, available: ['Front', 'Rear Left', 'Rear Right'] },
    { id: 'usman', name: 'Usman Malik', initials: 'UM', rating: '4.7', car: 'Suzuki Swift', color: 'White', plate: 'DEF-789', departure: '9:00 PM', pickupTime: '9:05 PM', pickup: 'Saddar', distance: '1 km', dropoff: 'Blue Area', seats: 2, match: 85, price: 240, available: ['Rear Left', 'Rear Middle'] }
];
export const TERMINAL = ['RiderDroppedOff', 'RiderRequestDeclined', 'RiderRequestExpired', 'RiderRiderCancelled', 'RiderDriverCancelled', 'RiderPickupMissed'];
const initial = { pickup: CURRENT, destination: null, seats: 1, date: 'Today', departure: '8:30 PM', luggage: 'None', driverPref: 'No preference', coPref: 'No preference', preferences: [], selectedRide: RIDES[0], selectedSeats: [], booking: null, history: [], saved: [{ id: 'university', name: 'University', pickup: HOME, destination: BIIT }, { id: 'islamabad', name: 'Islamabad', pickup: { ...HOME, detail: 'Rawalpindi' }, destination: BLUE }, { id: 'office', name: 'Office', pickup: HOME, destination: BLUE }], profile: { name: 'Ahmed Khan', email: 'ahmed.khan@example.com', gender: '', phone: '' } };
const Context = createContext(null);
export function RiderProvider({ children }) {
    const [state, setState] = useState(initial);
    const patch = value => setState(s => ({ ...s, ...(typeof value === 'function' ? value(s) : value) }));
    const start = () => setState(s => ({ ...s, booking: { id: String(Date.now()), ride: s.selectedRide, pickup: s.pickup, destination: s.destination, seats: s.seats, selectedSeats: s.selectedSeats, date: s.date, departure: s.departure, status: 'RiderRequestPending' } }));
    const transition = status => setState(s => {
        if (!s.booking)
            return s;
        const booking = { ...s.booking, status };
        return { ...s, booking, history: TERMINAL.includes(status) ? [booking, ...s.history.filter(h => h.id !== booking.id)] : s.history };
    });
    const rate = (rating, feedback, tags) => setState(s => {
        if (!s.booking)
            return s;
        const booking = { ...s.booking, rating, feedback, tags };
        return { ...s, booking, history: s.history.map(h => h.id === booking.id ? booking : h) };
    });
    const saveRoute = route => setState(s => ({ ...s, saved: s.saved.some(r => r.id === route.id) ? s.saved.map(r => r.id === route.id ? route : r) : [...s.saved, route] }));
    const removeRoute = id => setState(s => ({ ...s, saved: s.saved.filter(r => r.id !== id) }));
    return <Context.Provider value={{ state, patch, start, transition, rate, saveRoute, removeRoute }}>{children}</Context.Provider>;
}
export function useRider() {
    const value = useContext(Context);
    if (!value)
        throw new Error('RiderProvider missing');
    return value;
}
export const isActive = b => !!b && !TERMINAL.includes(b.status);
