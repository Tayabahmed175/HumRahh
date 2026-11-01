import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    Alert,
    StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
    { name: 'CurrencyDB.db' },
    () => console.log('Database opened'),
    error => console.log(error),
);

// Sample currencies: [code, name, symbol]
const currencyData = [
    ['USD', 'US Dollar', '$'],
    ['PKR', 'Pakistani Rupee', 'Rs'],
    ['EUR', 'Euro', '€'],
    ['GBP', 'British Pound', '£'],
    ['SAR', 'Saudi Riyal', 'SR'],
];

// Sample rates: [fromID, toID, rate]  (1=USD, 2=PKR, 3=EUR, 4=GBP, 5=SAR)
const rateData = [
    [1, 2, 278.5], [1, 3, 0.92], [1, 4, 0.79], [1, 5, 3.75],
    [2, 1, 0.0035907], [2, 3, 0.0033034], [2, 4, 0.0028366], [2, 5, 0.013465],
    [3, 1, 1.086957], [3, 2, 302.7174], [3, 4, 0.858696], [3, 5, 4.076087],
    [4, 1, 1.265823], [4, 2, 352.531646], [4, 3, 1.164557], [4, 5, 4.746835],
    [5, 1, 0.266667], [5, 2, 74.266667], [5, 3, 0.245333], [5, 4, 0.210667],
];

function CurrencyConverter() {
    const [amount, setAmount] = useState('');
    const [currencies, setCurrencies] = useState([]);
    const [fromId, setFromId] = useState(1);
    const [toId, setToId] = useState(2);
    const [result, setResult] = useState(null);

    useEffect(() => {
        db.transaction(tx => {
            tx.executeSql('PRAGMA foreign_keys = ON');

            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS Currency (
                    CurrencyID INTEGER PRIMARY KEY AUTOINCREMENT,
                    CurrencyCode TEXT NOT NULL UNIQUE,
                    CurrencyName TEXT NOT NULL,
                    Symbol TEXT NOT NULL,
                    IsActive INTEGER NOT NULL DEFAULT 1
                )`,
            );

            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS ExchangeRate (
                    RateID INTEGER PRIMARY KEY AUTOINCREMENT,
                    FromCurrencyID INTEGER NOT NULL,
                    ToCurrencyID INTEGER NOT NULL,
                    Rate REAL NOT NULL,
                    UNIQUE (FromCurrencyID, ToCurrencyID),
                    FOREIGN KEY (FromCurrencyID) REFERENCES Currency (CurrencyID),
                    FOREIGN KEY (ToCurrencyID) REFERENCES Currency (CurrencyID)
                )`,
            );

            // INSERT OR IGNORE: records are added only once
            currencyData.forEach(c => {
                tx.executeSql(
                    'INSERT OR IGNORE INTO Currency (CurrencyCode, CurrencyName, Symbol, IsActive) VALUES (?, ?, ?, 1)',
                    c,
                );
            });

            rateData.forEach(r => {
                tx.executeSql(
                    'INSERT OR IGNORE INTO ExchangeRate (FromCurrencyID, ToCurrencyID, Rate) VALUES (?, ?, ?)',
                    r,
                );
            });
        }, error => console.log(error), () => loadCurrencies());
    }, []);

    // LOAD CURRENCIES FOR DROPDOWNS
    const loadCurrencies = () => {
        db.transaction(tx => {
            tx.executeSql(
                'SELECT * FROM Currency WHERE IsActive = 1 ORDER BY CurrencyID',
                [],
                (tx, res) => {
                    const data = [];
                    for (let i = 0; i < res.rows.length; i++) {
                        data.push(res.rows.item(i));
                    }
                    setCurrencies(data);
                },
            );
        });
    };

    const findCurrency = id => currencies.find(c => c.CurrencyID === id);

    // CONVERT
    const convert = () => {
        const value = Number(amount);

        if (!amount.trim() || !Number.isFinite(value) || value <= 0) {
            Alert.alert('Error', 'Enter an amount greater than 0');
            return;
        }

        const showResult = rate => {
            setResult({
                from: findCurrency(fromId),
                to: findCurrency(toId),
                amount: value,
                rate: rate,
                converted: value * rate,
            });
        };

        if (fromId === toId) {
            showResult(1);
            return;
        }

        db.transaction(tx => {
            tx.executeSql(
                'SELECT Rate FROM ExchangeRate WHERE FromCurrencyID = ? AND ToCurrencyID = ?',
                [fromId, toId],
                (tx, res) => {
                    if (res.rows.length === 0) {
                        Alert.alert('Error', 'No exchange rate found');
                    } else {
                        showResult(res.rows.item(0).Rate);
                    }
                },
            );
        });
    };

    const swap = () => {
        setFromId(toId);
        setToId(fromId);
        setResult(null);
    };

    const format = n =>
        n.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Currency Converter</Text>

            <Text style={styles.label}>Amount</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter amount"
                value={amount}
                onChangeText={text => {
                    setAmount(text);
                    setResult(null);
                }}
                keyboardType="decimal-pad"
            />

            <Text style={styles.label}>From</Text>
            <View style={styles.pickerBox}>
                <Picker
                    selectedValue={fromId}
                    onValueChange={value => {
                        setFromId(value);
                        setResult(null);
                    }}>
                    {currencies.map(c => (
                        <Picker.Item
                            key={c.CurrencyID}
                            label={c.CurrencyCode + ' - ' + c.CurrencyName}
                            value={c.CurrencyID}
                        />
                    ))}
                </Picker>
            </View>

            <Pressable style={styles.swap} onPress={swap}>
                <Text style={styles.swapText}>Swap</Text>
            </Pressable>

            <Text style={styles.label}>To</Text>
            <View style={styles.pickerBox}>
                <Picker
                    selectedValue={toId}
                    onValueChange={value => {
                        setToId(value);
                        setResult(null);
                    }}>
                    {currencies.map(c => (
                        <Picker.Item
                            key={c.CurrencyID}
                            label={c.CurrencyCode + ' - ' + c.CurrencyName}
                            value={c.CurrencyID}
                        />
                    ))}
                </Picker>
            </View>

            <Pressable style={styles.button} onPress={convert}>
                <Text style={styles.buttonText}>Convert</Text>
            </Pressable>

            {result && (
                <View style={styles.resultBox}>
                    <Text style={styles.resultLabel}>Converted amount</Text>
                    <Text style={styles.resultValue}>
                        {result.to.Symbol} {format(result.converted)}
                    </Text>
                    <Text style={styles.resultLine}>
                        {format(result.amount)} {result.from.CurrencyCode} ={' '}
                        {format(result.converted)} {result.to.CurrencyCode}
                    </Text>
                    <Text style={styles.resultRate}>
                        Rate: 1 {result.from.CurrencyCode} = {result.rate}{' '}
                        {result.to.CurrencyCode}
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 18,
        backgroundColor: '#F5F5F5',
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#222',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#444',
        marginBottom: 6,
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 6,
        paddingHorizontal: 12,
        marginBottom: 14,
        color: '#222',
        fontSize: 16,
    },
    pickerBox: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 6,
        marginBottom: 6,
    },
    swap: {
        alignSelf: 'center',
        padding: 8,
    },
    swapText: {
        color: '#1976D2',
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#1976D2',
        padding: 14,
        marginTop: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    resultBox: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 8,
        padding: 16,
        marginTop: 20,
        alignItems: 'center',
    },
    resultLabel: {
        color: '#666',
        fontSize: 13,
    },
    resultValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#218838',
        marginVertical: 6,
    },
    resultLine: {
        fontSize: 15,
        color: '#222',
    },
    resultRate: {
        fontSize: 13,
        color: '#666',
        marginTop: 6,
    },
});

export default CurrencyConverter;