import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import { C } from '../theme';

import {
  findPlaces,
} from '../services/geocode';

export default function LocationSearchModal({
  visible,
  title,
  onClose,
  onSelect,
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);

  async function search() {
    if (busy || query.trim().length < 3) {
      return;
    }

    setBusy(true);

    try {
      const items = await findPlaces(query);

      setResults(items);

      if (!items.length) {
        Alert.alert(
          'No results',
          'Try adding the city or district.'
        );
      }
    } catch (error) {
      Alert.alert(
        'Search failed',
        error.message
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
    >
      <SafeAreaView style={s.page}>
        <View style={s.header}>
          <TouchableOpacity onPress={onClose}>
            <MaterialDesignIcons
              name="arrow-left"
              size={25}
              color={C.dark}
            />
          </TouchableOpacity>

          <Text style={s.title}>
            {title || 'Search location'}
          </Text>
        </View>

        <View style={s.row}>
          <TextInput
            style={s.input}
            placeholder="Saddar Rawalpindi / COMSATS Islamabad"
            placeholderTextColor="#999"
            value={query}
            onChangeText={value => {
              setQuery(value);
              setResults([]);
            }}
            onSubmitEditing={search}
            returnKeyType="search"
          />

          <TouchableOpacity
            onPress={search}
            style={s.search}
          >
            {busy ? (
              <ActivityIndicator color="white" />
            ) : (
              <MaterialDesignIcons
                name="magnify"
                size={25}
                color="white"
              />
            )}
          </TouchableOpacity>
        </View>

        <Text style={s.helper}>
          Enter a full place name, then tap Search.
          Select a result to place its marker.
        </Text>

        <FlatList
          data={results}
          keyExtractor={item => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <TouchableOpacity
              style={s.result}
              onPress={() => {
                onSelect(item);
                setQuery('');
                setResults([]);
                onClose();
              }}
            >
              <MaterialDesignIcons
                name="map-marker"
                size={21}
                color={C.orange}
              />

              <Text style={s.resultName}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />

        <Text style={s.credit}>
          Search: Photon / © OpenStreetMap contributors
        </Text>
      </SafeAreaView>
    </Modal>
  );
}

const s = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: C.bg,
  },

  header: {
    height: 65,
    paddingHorizontal: 20,
    gap: 17,
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: C.dark,
  },

  row: {
    flexDirection: 'row',
    marginHorizontal: 20,
    gap: 10,
  },

  input: {
    flex: 1,
    backgroundColor: C.white,
    borderRadius: 12,
    borderColor: C.border,
    borderWidth: 1,
    paddingHorizontal: 12,
    color: C.dark,
  },

  search: {
    backgroundColor: C.orange,
    width: 52,
    height: 51,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  helper: {
    marginHorizontal: 20,
    marginVertical: 16,
    fontSize: 12,
    color: C.grey,
  },

  result: {
    borderBottomColor: C.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingVertical: 19,
    paddingHorizontal: 22,
  },

  resultName: {
    flex: 1,
    color: C.dark,
    fontSize: 13,
  },

  credit: {
    padding: 12,
    textAlign: 'center',
    color: C.grey,
    fontSize: 10,
  },
});