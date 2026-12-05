import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar, TextInput, Image, Modal, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@react-native-vector-icons/material-design-icons';
import DriverMap from './DriverMap';
import LocationSearchModal from './LocationSearchModal';
import { fetchRoadRoute } from '../services/routing';
export const C = { bg: '#F7F5F1', white: '#FFFDFC', orange: '#EA6825', dark: '#202020', grey: '#77736E', border: '#DFDAD3', pale: '#FCF6EF', green: '#2A873A', black: '#060606' };
export { Icon };
export const s = StyleSheet.create({ page: { flex: 1, backgroundColor: C.bg }, header: { height: 56, borderRadius: 17, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, elevation: 4, shadowColor: '#000', shadowOpacity: .09, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } }, brand: { flexDirection: 'row', alignItems: 'center', gap: 5 }, brandText: { fontSize: 19, fontWeight: '800', color: C.dark }, mode: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: C.bg, borderColor: C.border, borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, elevation: 2, marginTop: 10 }, badge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 18, borderColor: C.border, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: C.bg, elevation: 2 }, dot: { height: 8, width: 8, borderRadius: 4, backgroundColor: C.orange }, body: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 18, gap: 12, flexGrow: 1 }, title: { fontSize: 23, fontWeight: '800', color: C.dark, letterSpacing: -.5 }, h2: { fontSize: 19, fontWeight: '750', color: C.dark, letterSpacing: -.3 }, txt: { fontSize: 14, color: C.dark, lineHeight: 19 }, muted: { fontSize: 12, color: C.grey, lineHeight: 17 }, label: { fontSize: 10, color: C.grey, textTransform: 'uppercase' }, bold: { fontWeight: '700', color: C.dark }, orange: { color: C.orange }, card: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 14, padding: 15, gap: 8 }, selected: { backgroundColor: C.pale, borderColor: C.orange }, row: { flexDirection: 'row', alignItems: 'center', gap: 9 }, between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, flex: { flex: 1 }, line: { height: 1, backgroundColor: C.border, marginVertical: 4 }, footer: { paddingHorizontal: 20, paddingTop: 9, paddingBottom: 13, gap: 8, backgroundColor: C.bg }, btn: { minHeight: 54, borderRadius: 12, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, paddingVertical: 12, flexDirection: 'row', gap: 6, elevation: 2 }, btnText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', textAlign: 'center' }, outline: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, elevation: 0 }, outlineText: { color: C.grey }, black: { backgroundColor: C.black, elevation: 0 }, avatar: { width: 40, height: 40, borderRadius: 22, backgroundColor: '#FAEBDD', alignItems: 'center', justifyContent: 'center' }, input: { fontSize: 14, color: C.dark, paddingVertical: 5, paddingHorizontal: 0 }, chip: { flex: 1, minHeight: 34, borderRadius: 10, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', padding: 5, backgroundColor: C.white }, chipText: { fontSize: 11, color: C.dark, textAlign: 'center' }, sheet: { backgroundColor: C.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 22, gap: 12 }, handle: { width: 36, height: 4, borderRadius: 4, backgroundColor: C.border, alignSelf: 'center' }, map: { borderRadius: 16, overflow: 'hidden', backgroundColor: '#EDEAE4' }, tiny: { fontSize: 11, color: C.grey }, center: { textAlign: 'center' }, demo: { fontSize: 11, color: C.grey, textAlign: 'center', padding: 5 }, spacer: { flex: 1 } });
export function Txt({ children, style, ...props }) { return <Text style={[s.txt, style]} {...props}>{children}</Text>; }
export function Muted({ children, style }) { return <Text style={[s.muted, style]}>{children}</Text>; }
export function Label({ children, style }) { return <Text style={[s.label, style]}>{children}</Text>; }
export function Title({ children, style }) { return <Text style={[s.title, style]}>{children}</Text>; }
export function H2({ children, style }) { return <Text style={[s.h2, style]}>{children}</Text>; }
export function Card({ children, selected, style }) { return <View style={[s.card, selected && s.selected, style]}>{children}</View>; }
export function Line() { return <View style={s.line}/>; }
export function Btn({ children, onPress, variant = 'primary', disabled = false, style, icon }) { return <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={onPress} style={[s.btn, variant === 'outline' && s.outline, variant === 'black' && s.black, disabled && { backgroundColor: '#B5B1AB', borderColor: '#B5B1AB', elevation: 0 }, style]}>{icon && <Icon name={icon} size={18} color={variant === 'outline' ? C.dark : '#fff'}/>}<Text style={[s.btnText, variant === 'outline' && s.outlineText, variant === 'black' && { color: '#FF4A23' }, disabled && { color: '#fff' }]}>{children}</Text></TouchableOpacity>; }
export function Header({ navigation, menu = false }) { return <View style={s.header}><TouchableOpacity accessibilityLabel={menu ? 'Menu' : 'Back'} onPress={() => menu ? navigation.navigate('RiderNavigationDrawer') : navigation.goBack()}><Icon name={menu ? 'menu' : 'arrow-left'} size={22} color={C.dark}/></TouchableOpacity><View style={s.brand}><Icon name="handshake-outline" color="#F7A37D" size={19}/><Text style={s.brandText}>Hum<Text style={s.orange}>Rah</Text></Text></View><TouchableOpacity style={s.row} onPress={() => Alert.alert('Safety', 'Check driver and vehicle details. For urgent help contact local emergency services. Live safety support is not connected.')}><Icon name="shield-outline" size={20} color={C.orange}/><Muted>Safety</Muted></TouchableOpacity></View>; }
export function Badge({ children, mode = false }) { return <View style={mode ? s.mode : s.badge}><View style={s.dot}/><Text style={{ fontSize: 11, fontWeight: '600', color: C.dark }}>{children}</Text></View>; }
export function Page({
    navigation,
    children,
    footer,
    menu = false,
    mode = true,
    bodyStyle,
    header = true
}) {
    return (
        <SafeAreaView style={s.page}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={C.bg}
            />

            {header && (
                <Header
                    navigation={navigation}
                    menu={menu}
                />
            )}

            {mode && (
                <Badge mode>RIDER MODE</Badge>
            )}

            <ScrollView
                style={s.flex}
                contentContainerStyle={[s.body, bodyStyle]}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {children}
            </ScrollView>

            {footer && (
                <View style={s.footer}>
                    {footer}
                </View>
            )}
        </SafeAreaView>
    );
}
export function Row({ left, right }) { return <View style={s.between}><Txt style={{ flex: 1 }}>{left}</Txt><Txt style={{ textAlign: 'right', flexShrink: 1 }}>{right}</Txt></View>; }
export function Avatar({ ride, verified = false }) { return <View style={s.row}><View style={s.avatar}><Txt style={{ color: C.orange, fontWeight: '600' }}>{ride.initials}</Txt></View><View style={s.flex}><Txt>{ride.name}</Txt><Muted>☆ {ride.rating}{verified ? ' · Verified' : ''}</Muted></View></View>; }
export function Places({ pickup, destination, onSelect, compact = false, home = false }) {
    const [field, setField] = useState(null);
    return <><Card style={home ? { borderWidth: 0, elevation: 4 } : null}>{['pickup', 'destination'].map((key, i) => <React.Fragment key={key}>{i > 0 && <Line />}<TouchableOpacity style={s.row} onPress={() => setField(key)}><View style={[s.dot, { backgroundColor: i ? C.orange : C.green }]}/><View style={s.flex}><Label style={i && { color: C.orange }}>{i ? 'To' : 'From'}</Label><Txt style={i && home ? { fontWeight: '700' } : null}>{(i ? destination : pickup)?.name || (i ? 'Where are you going?' : 'Select pickup')}</Txt>{!compact && (i ? destination : pickup)?.detail && <Muted>{(i ? destination : pickup).detail}</Muted>}</View><Icon name={home ? 'magnify' : 'chevron-right'} size={19} color={C.grey}/></TouchableOpacity></React.Fragment>)}</Card><LocationSearchModal visible={!!field} title={field === 'pickup' ? 'Pickup location' : 'Destination'} onClose={() => setField(null)} onSelect={p => {
            if (field)
                onSelect(field, p);
            setField(null);
        }}/></>;
}
export function Trip({ pickup, destination, detail }) { return <Card><View style={s.row}><View style={[s.dot, { backgroundColor: C.orange }]}/><Txt style={s.flex}>{pickup?.name || 'Current Location'}</Txt></View><Icon name="arrow-down" size={17} color={C.grey}/><View style={s.row}><View style={[s.dot, { backgroundColor: C.dark }]}/><Txt style={s.flex}>{destination?.name || 'Destination'}</Txt></View>{detail && <Muted style={s.center}>{detail}</Muted>}</Card>; }
const ART = { home: require('../assets/rider/home.png'), finding: require('../assets/rider/finding.png'), waiting: require('../assets/rider/waiting.png'), approaching: require('../assets/rider/approaching.png'), pickup: require('../assets/rider/pickup.png'), onboard: require('../assets/rider/onboard.png'), active: require('../assets/rider/active.png'), approachdrop: require('../assets/rider/approachdrop.png'), arrived: require('../assets/rider/arrived.png'), dropped: require('../assets/rider/dropped.png'), historical: require('../assets/rider/historical.png') };
// Share successful road routes between Rider screens to avoid repeat requests.
const roadCache = new Map();
const pendingRoads = new Map();
const NO_STOPS = [];

function validMapPoint(point) {
    return Array.isArray(point?.coords) && point.coords.length === 2 &&
        point.coords.every(Number.isFinite) && Math.abs(point.coords[0]) <= 180 &&
        Math.abs(point.coords[1]) <= 90;
}

function loadRiderRoad(key) {
    if (roadCache.has(key)) return Promise.resolve(roadCache.get(key));
    if (pendingRoads.has(key)) return pendingRoads.get(key);
    const points = key.split(';').map(pair => ({ coords: pair.split(',').map(Number) }));
    const pending = fetchRoadRoute(points).then(result => {
        if (!result?.geometry) throw new Error('No drivable route found');
        if (roadCache.size >= 40) roadCache.delete(roadCache.keys().next().value);
        roadCache.set(key, result);
        return result;
    }).finally(() => pendingRoads.delete(key));
    pendingRoads.set(key, pending);
    return pending;
}

export function MapPanel({ kind = 'home', pickup, destination, height = 220, previewOnly = false }) {
    const [open, setOpen] = useState(false);
    const [result, setResult] = useState(null);
    const [retry, setRetry] = useState(0);
    const from = validMapPoint(pickup) ? pickup : null;
    const to = validMapPoint(destination) ? destination : null;
    const key = from && to && from.coords.join(',') !== to.coords.join(',')
        ? `${from.coords.join(',')};${to.coords.join(',')}` : '';

    useEffect(() => {
        if (previewOnly || !key) return;
        let active = true;
        setResult({ key, loading: true });
        loadRiderRoad(key).then(route => {
            if (active) setResult({ key, route });
        }).catch(error => {
            if (active) setResult({ key, error: error.message || 'Routing unavailable' });
        });
        return () => { active = false; };
    }, [key, previewOnly, retry]);

    // A non-interactive backdrop avoids mounting a second native map beneath the drawer.
    if (previewOnly) {
        return <View style={[s.map, { height }]}><Image source={ART[kind] || ART.home}
            resizeMode="cover" style={{ width: '100%', height: '100%' }}/></View>;
    }

    const current = result?.key === key ? result : null;
    const road = current?.route || (key ? roadCache.get(key) : null) || null;
    const map = mapHeight => <DriverMap pickup={from} destination={to}
        stopovers={NO_STOPS} route={road} height={mapHeight}/>;
    const status = key && !road ? <View style={[s.row, { paddingHorizontal: 3, paddingTop: 5 }]}>
        <Muted style={s.flex}>{current?.error ? `Road route unavailable: ${current.error}` : 'Loading road route…'}</Muted>
        {!!current?.error && <TouchableOpacity accessibilityRole="button" onPress={() => setRetry(n => n + 1)}><Txt style={s.orange}>Retry</Txt></TouchableOpacity>}
    </View> : null;

    return <View>
        <View style={[s.map, { height }]}>
            {!open && map(height)}
            <TouchableOpacity accessibilityLabel="Expand OpenStreetMap" onPress={() => setOpen(true)}
                style={{ position: 'absolute', right: 12, bottom: 26, backgroundColor: C.white, borderRadius: 10, padding: 9, elevation: 4 }}>
                <Icon name="fullscreen" size={21} color={C.dark}/>
            </TouchableOpacity>
        </View>
        {status}
        <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
            {open && <SafeAreaView style={s.page}>
                <View style={{ flex: 1, padding: 16, gap: 12 }}>
                    <H2>OpenStreetMap</H2>
                    <Muted>Selected locations · no live driver tracking</Muted>
                    <View style={{ flex: 1 }}>{map('100%')}</View>
                    {status}
                    <Btn variant="outline" onPress={() => setOpen(false)}>Close Map</Btn>
                </View>
            </SafeAreaView>}
        </Modal>
    </View>;
}
export function Chips({ values, value, onChange, multi = false }) { return <View style={s.row}>{values.map(v => { const on = multi ? value.includes(v) : value === v; return <TouchableOpacity key={v} accessibilityRole="button" accessibilityState={{ selected: on }} style={[s.chip, on && s.selected]} onPress={() => onChange(multi ? (on ? value.filter(x => x !== v) : [...value, v]) : v)}><Text style={[s.chipText, on && { color: C.orange }]}>{on ? '✓ ' : ''}{v}</Text></TouchableOpacity>; })}</View>; }
export function Field({ label, value, onChangeText, placeholder, keyboardType, multiline }) { return <Card><Label>{label}</Label><TextInput style={s.input} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={C.grey} keyboardType={keyboardType} multiline={multiline}/></Card>; }
export function Demo({ children }) { return <View style={{ gap: 6, paddingTop: 5 }}><Text style={s.demo}>Demo controls · no live driver or payment</Text>{children}</View>; }
export function Contact() { return <View style={s.row}><Btn style={s.flex} variant="outline" icon="message-outline" onPress={() => Alert.alert('Message', 'Driver messaging is not connected in this demo.')}>Message</Btn><Btn style={s.flex} variant="outline" icon="phone-outline" onPress={() => Alert.alert('Call', 'Driver calling is not connected in this demo.')}>Call</Btn></View>; }
export function SafetyActions({ pickup, destination }) { return <><View style={s.row}><Btn style={s.flex} variant="outline" icon="alert-circle-outline" onPress={() => Alert.alert('SOS', 'For emergencies contact local emergency services. No SOS dispatch is connected.')}>SOS</Btn><Btn style={s.flex} variant="outline" icon="flag-outline" onPress={() => Alert.alert('Report', 'Reporting service is not connected.')}>Report</Btn></View><Btn icon="share-variant" onPress={() => Share.share({ message: `HumRah demo route: ${pickup?.name || 'Pickup'} → ${destination?.name || 'Destination'}. No live tracking link.` })}>Share Ride</Btn></>; }
