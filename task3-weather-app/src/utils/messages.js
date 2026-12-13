const ERRORS = {
  empty: 'Type a city name first.',
  'not-found': 'No city found with that name. Check the spelling.',
  'missing-key': 'The weather API key is missing. Add it to the .env file and restart.',
  'invalid-key':
    'The weather API key was rejected. A new key can take two hours to work.',
  'rate-limit': 'Too many requests. Wait a minute, then try again.',
  offline: 'You appear to be offline. Check your connection.',
  network: 'Could not reach the weather service. Check your connection.',
  server: 'The weather service had a problem. Try again shortly.',
  'location-denied': 'Location access was denied. Search for a city instead.',
  'location-failed': 'Your location could not be found. Search for a city instead.',
};

export const errorMessage = (kind) => ERRORS[kind] ?? ERRORS.server;
