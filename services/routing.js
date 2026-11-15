// Development only. Use a provisioned routing service
// or your own backend for production.

export async function fetchRoadRoute(points) {
  if (
    points.length < 2 ||
    points.some(p => !p || !p.coords)
  ) {
    return null;
  }

  const coordinates = points
    .map(point => point.coords.join(','))
    .join(';');

  const url =
    'https://router.project-osrm.org/route/v1/driving/' +
    coordinates +
    '?overview=full&geometries=geojson&steps=false';

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Routing server returned ${response.status}`
    );
  }

  const data = await response.json();
  const route = data.routes?.[0];

  if (!route?.geometry?.coordinates) {
    throw new Error('No drivable route found');
  }

  return {
    geometry: {
      type: 'Feature',
      geometry: route.geometry,
      properties: {},
    },
    km: route.distance / 1000,
    minutes: route.duration / 60,
  };
}