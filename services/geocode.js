// Public Photon API: development/testing only.

const ENDPOINT = 'https://photon.komoot.io/api/';

export async function findPlaces(query) {
  const q = query.trim();

  if (q.length < 3) {
    return [];
  }

  const url =
    `${ENDPOINT}?q=${encodeURIComponent(q)}` +
    '&limit=5&lat=33.60&lon=73.05';

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(
      `Search service returned ${response.status}`
    );
  }

  const data = await response.json();

  return (data.features || [])
    .map((feature, index) => {
      const p = feature.properties || {};

      const name = [
        p.name,
        p.city || p.county,
        p.state,
        p.country,
      ]
        .filter(Boolean)
        .join(', ');

      return {
        id: `${p.osm_id || index}-${index}`,
        name: name || q,
        coords: feature.geometry.coordinates,
      };
    })
    .filter(
      item =>
        Array.isArray(item.coords) &&
        item.coords.length === 2
    );
}