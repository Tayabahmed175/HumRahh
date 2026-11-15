import React, {
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import MaterialDesignIcons from
  '@react-native-vector-icons/material-design-icons';

import {
  Map,
  Camera,
  Marker,
  GeoJSONSource,
  Layer,
} from '@maplibre/maplibre-react-native';

import {
  C,
  MAP_STYLE,
  RAWALPINDI,
} from '../theme';

function Pin({ label, color }) {
  return (
    <View
      style={[
        s.pin,
        { backgroundColor: color },
      ]}
    >
      <Text style={s.pinText}>
        {label}
      </Text>
    </View>
  );
}

export default function DriverMap({
  pickup,
  destination,
  stopovers = [],
  height = 265,
  onLongPress,
  route = null,
}) {
  const camera = useRef(null);

  useEffect(() => {
    const coords = [
      pickup,
      ...stopovers,
      destination,
    ]
      .filter(Boolean)
      .map(point => point.coords);

    if (coords.length >= 2) {
      const lngs = coords.map(p => p[0]);
      const lats = coords.map(p => p[1]);

      camera.current?.fitBounds(
        [
          Math.min(...lngs),
          Math.min(...lats),
          Math.max(...lngs),
          Math.max(...lats),
        ],
        {
          top: 46,
          bottom: 46,
          left: 38,
          right: 38,
        },
        700
      );
    } else if (coords.length === 1) {
      camera.current?.easeTo({
        center: coords[0],
        zoom: 13,
        duration: 450,
      });
    }
  }, [pickup, destination, stopovers]);

  const center = pickup?.coords || RAWALPINDI;

  return (
    <View style={[s.wrap, { height }]}>
      <Map
        style={{ flex: 1 }}
        mapStyle={MAP_STYLE}
        onLongPress={event => {
          const coords =
            event?.nativeEvent?.lngLat;

          if (
            onLongPress &&
            Array.isArray(coords) &&
            coords.length === 2
          ) {
            onLongPress(coords);
          }
        }}
      >
        <Camera
          ref={camera}
          initialViewState={{
            center,
            zoom: 12,
          }}
        />

        {route?.geometry && (
          <GeoJSONSource
            id="driver-route-source"
            data={route.geometry}
          >
            <Layer
              id="driver-route-line"
              source="driver-route-source"
              type="line"
              paint={{
                'line-color': C.orange,
                'line-width': 5,
                'line-opacity': 0.9,
              }}
              layout={{
                'line-cap': 'round',
                'line-join': 'round',
              }}
            />
          </GeoJSONSource>
        )}

        {!!pickup && (
          <Marker
            id="driver-start"
            anchor="bottom"
            lngLat={pickup.coords}
          >
            <Pin
              label="P"
              color={C.green}
            />
          </Marker>
        )}

        {!!destination && (
          <Marker
            id="driver-end"
            anchor="bottom"
            lngLat={destination.coords}
          >
            <Pin
              label="D"
              color={C.orange}
            />
          </Marker>
        )}

        {stopovers.map((point, index) => (
          <Marker
            key={point.id || index}
            id={`driver-stop-${index}`}
            anchor="bottom"
            lngLat={point.coords}
          >
            <Pin
              label={String(index + 1)}
              color={C.dark}
            />
          </Marker>
        ))}
      </Map>

      <View style={s.controls}>
        <TouchableOpacity
          style={s.control}
          onPress={() =>
            camera.current?.zoomTo(14, {
              duration: 300,
            })
          }
        >
          <MaterialDesignIcons
            name="plus"
            color={C.dark}
            size={22}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.control}
          onPress={() =>
            camera.current?.zoomTo(11, {
              duration: 300,
            })
          }
        >
          <MaterialDesignIcons
            name="minus"
            color={C.dark}
            size={22}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.control}
          onPress={() =>
            camera.current?.easeTo({
              center,
              zoom: 13,
              duration: 400,
            })
          }
        >
          <MaterialDesignIcons
            name="crosshairs-gps"
            color={C.dark}
            size={21}
          />
        </TouchableOpacity>
      </View>

      <View style={s.credit}>
        <Text
          style={{
            fontSize: 9,
            color: C.dark,
          }}
        >
          © OpenStreetMap contributors
        </Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    borderRadius: 20,
    backgroundColor: '#EDE9E3',
    borderWidth: 1,
    borderColor: C.border,
  },

  pin: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pinText: {
    color: 'white',
    fontWeight: '800',
  },

  controls: {
    position: 'absolute',
    right: 11,
    top: 10,
    gap: 7,
  },

  control: {
    backgroundColor: 'white',
    width: 37,
    height: 37,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },

  credit: {
    position: 'absolute',
    bottom: 4,
    left: 6,
    paddingHorizontal: 5,
    borderRadius: 3,
    backgroundColor: '#FFFFFFBB',
  },
});