import React, { createContext, useContext, useState } from 'react';
const Context = createContext(null);
const initialGroups = [{ id: 'biit', name: 'BIIT Daily Commute', from: 'Saddar', to: 'BIIT', schedule: 'Weekdays · 8:30 AM', category: 'University', members: [{ name: 'Talal Tariq', role: 'Admin' }, { name: 'Ali Raza', role: 'Member' }, { name: 'Sara Khan', role: 'Member' }], pending: ['Usman Ali'] }, { id: 'office', name: 'Office Commute', from: 'Rawalpindi', to: 'Blue Area', schedule: 'Weekdays · 9:00 AM', category: 'Work', members: [{ name: 'Talal Tariq', role: 'Member' }, { name: 'Ahmed Khan', role: 'Admin' }], pending: [] }];
const initialInvites = [{ id: 'university', name: 'University Group', from: 'Saddar', to: 'BIIT', inviter: 'Ahmed Khan', schedule: 'Weekdays · 8:30 AM', category: 'University' }];
export const demoContacts = [{ id: 'ali', name: 'Ali Raza' }, { id: 'sara', name: 'Sara Khan' }, { id: 'ahmed', name: 'Ahmed Khan' }, { id: 'usman', name: 'Usman Ali' }];
export function CommonProvider({ children }) {
    const [groups, setGroups] = useState(initialGroups);
    const [invites, setInvites] = useState(initialInvites);
    const [chats, setChats] = useState({});
    const createGroup = data => { const id = String(Date.now()); setGroups(old => [...old, { ...data, id, members: [{ name: 'Talal Tariq', role: 'Admin' }], pending: [] }]); return id; };
    const answerInvite = (invite, accept) => { setInvites(old => old.filter(x => x.id !== invite.id)); if (accept)
        setGroups(old => old.some(x => x.id === invite.id) ? old : [...old, { ...invite, members: [{ name: invite.inviter, role: 'Admin' }, { name: 'Talal Tariq', role: 'Member' }], pending: [] }]); };
    const leaveGroup = id => setGroups(old => old.filter(x => x.id !== id));
    const inviteMembers = (id, names) => setGroups(old => old.map(x => x.id === id ? { ...x, pending: [...new Set([...x.pending, ...names.filter(n => !x.members.some(m => m.name === n))])] } : x));
    const send = (id, message) => setChats(old => ({ ...old, [id]: [...(old[id] || []), { id: String(Date.now()), text: message, mine: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] }));
    return <Context.Provider value={{ groups, invites, chats, createGroup, answerInvite, leaveGroup, inviteMembers, send }}>{children}</Context.Provider>;
}
export function useCommon() { const state = useContext(Context); if (!state)
    throw new Error('CommonProvider missing'); return state; }
