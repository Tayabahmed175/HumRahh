import React from 'react';
import { View } from 'react-native';
import { Sheet, Card, Txt, Muted, Btn, s } from '../../components/CommonUI';
export default function ContactsPermissionSheet({ navigation, route }) { return <Sheet navigation={navigation} title="Find people you know on HumRah" subtitle="Allow contact access to find your contacts who already use HumRah." footer={<View style={s.row}><Btn outline style={s.flex} onPress={() => navigation.goBack()}>Not Now</Btn><Btn style={s.flex} onPress={() => navigation.replace('InviteContacts', { id: route.params?.id })}>Continue</Btn></View>}><Card><Txt style={s.bold}>Privacy first</Txt><Muted>This demo uses sample contacts only. It does not request phone contacts permission or upload your address book.</Muted></Card></Sheet>; }
