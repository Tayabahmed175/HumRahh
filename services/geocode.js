
const ENDPOINT =
  'https://nominatim.openstreetmap.org/search';

const cache = new Map();

let lastRequest = 0;
let requestQueue = Promise.resolve();

export async function findPlaces(query) {
  const q = query.trim();

  if (q.length < 3) {
    return [];
  }

  // Support direct latitude and longitude input
  const match = q.match(
    /^(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)$/
  );

  if (match) {
    const lat = Number(match[1]);
    const lon = Number(match[3]);

    if (Math.abs(lat) > 90 || Math.abs(lon) > 180) {
      throw new Error('Invalid coordinates');
    }

    return [
      {
        id: `coords-${lat}-${lon}`,
        name: q,
        coords: [lon, lat],
      },
    ];
  }

  const key = q.toLowerCase();

  if (cache.has(key)) {
    return cache.get(key);
  }

  const task = requestQueue.then(async () => {
    if (cache.has(key)) {
      return cache.get(key);
    }

    // Limit requests to one per second
    const delay = Math.max(
      0,
      1100 - (Date.now() - lastRequest)
    );

    await new Promise(resolve =>
      setTimeout(resolve, delay)
    );

    lastRequest = Date.now();

    const url =
      `${ENDPOINT}?q=${encodeURIComponent(q)}` +
      '&format=jsonv2' +
      '&addressdetails=1' +
      '&limit=5' +
      '&countrycodes=pk' +
      '&accept-language=en';

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      15000
    );

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'User-Agent':
            'HumRah/1.0 (https://github.com/Tayabahmed175/HumRahh)',
        },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(
          `OpenStreetMap search returned ${response.status}`
        );
      }

      const data = await response.json();

      const results = data
        .map(item => ({
          id: String(item.place_id),
          name: item.display_name,
          coords: [
            Number(item.lon),
            Number(item.lat),
          ],
        }))
        .filter(item =>
          item.coords.every(Number.isFinite)
        );

      cache.set(key, results);

      return results;
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error(
          'Search timed out. Please try again.'
        );
      }

      throw error;
    } finally {
      clearTimeout(timeout);
    }
  });

  requestQueue = task.catch(() => {});

  return task;
}
