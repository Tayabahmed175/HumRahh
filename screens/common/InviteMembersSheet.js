import React from 'react';
import { Alert } from 'react-native';
import { Sheet, Entry, Muted } from '../../components/CommonUI';
import { useCommon } from '../../context/CommonContext';
export default function InviteMembersSheet({ navigation, route }) { const { groups } = useCommon(); const id = route.params?.id; const group = groups.find(g => g.id === id); return <Sheet navigation={navigation} title="Invite Members" subtitle="Invite people you know who already use HumRah.">{group ? <><Entry icon="contacts-outline" title="From Contacts" subtitle="Find contacts who already have HumRah" onPress={() => navigation.navigate('ContactsPermission', { id })}/><Entry icon="link-variant" title="Share Invite Link" onPress={() => Alert.alert('Invite link unavailable', 'A backend is required to create a real, shareable invitation link.')}/><Muted>Sample contacts only · no address book access.</Muted></> : <Muted>Group unavailable.</Muted>}</Sheet>; }
