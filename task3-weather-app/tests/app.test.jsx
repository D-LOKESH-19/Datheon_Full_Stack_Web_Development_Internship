import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { KEYS } from '../src/services/storage.js';
import { fakeFetch } from './fixtures.js';

function setup(fetchImpl = fakeFetch()) {
  const fetch = vi.fn(fetchImpl);
  vi.stubGlobal('fetch', fetch);
  render(<App />);
  return { user: userEvent.setup(), fetch };
}

const search = (user, city) => user.type(screen.getByRole('searchbox'), `${city}{Enter}`);
const heading = (name) => screen.findByRole('heading', { name });

const currentWeather = () =>
  within(screen.getByRole('region', { name: 'Current weather' }));

function stubLocation(getCurrentPosition) {
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: { getCurrentPosition },
  });
}

describe('App', () => {
  it('asks for a search on the first visit without calling the API', () => {
    const { fetch } = setup();
    expect(screen.getByText(/Search for a city/)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('shows current weather and five forecast cards', async () => {
    const { user } = setup();
    await search(user, 'Pune');
    expect(await heading('Pune, IN')).toBeInTheDocument();
    expect(currentWeather().getByText('25°C')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
    expect(screen.getByText('18 km/h')).toBeInTheDocument();
    expect(screen.getByText('1012 hPa')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('switches units without a new request', async () => {
    const { user, fetch } = setup();
    await search(user, 'Pune');
    await heading('Pune, IN');
    const calls = fetch.mock.calls.length;
    await user.click(screen.getByRole('button', { name: '°F' }));
    expect(currentWeather().getByText('77°F')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(calls);
  });

  it('shows a spinner message while loading', async () => {
    const { user } = setup(() => new Promise(() => {}));
    await search(user, 'Pune');
    expect(screen.getByRole('status')).toHaveTextContent('Loading weather');
  });

  it.each([
    ['Nowhere', 200, /No city found/],
    ['Pune', 401, /key was rejected/],
    ['Pune', 429, /Too many requests/],
    ['Pune', 500, /had a problem/],
  ])('explains a failure for %s with status %i', async (city, status, message) => {
    const { user } = setup(fakeFetch({ status }));
    await search(user, city);
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
  });

  it('retries after a network error', async () => {
    const working = fakeFetch();
    let fail = true;
    const { user } = setup((url) =>
      fail ? Promise.reject(new TypeError('failed')) : working(url),
    );
    await search(user, 'Pune');
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach');

    fail = false;
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await heading('Pune, IN')).toBeInTheDocument();
  });

  it('reports being offline', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const { user } = setup(() => Promise.reject(new TypeError('failed')));
    await search(user, 'Pune');
    expect(await screen.findByRole('alert')).toHaveTextContent('offline');
  });

  it('reports a missing key without calling the API', async () => {
    vi.stubEnv('VITE_OPENWEATHER_API_KEY', '');
    const { user, fetch } = setup();
    await search(user, 'Pune');
    expect(await screen.findByRole('alert')).toHaveTextContent('key is missing');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('rejects an empty search', async () => {
    const { user, fetch } = setup();
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Type a city name');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('ignores an older reply that arrives after a newer search', async () => {
    const working = fakeFetch();
    let releaseSlow;
    const { user } = setup((input) => {
      if (!input.includes('q=Slowtown')) return working(input);
      return new Promise((resolve) => {
        releaseSlow = () => resolve(working(input));
      });
    });

    await search(user, 'Slowtown');
    await user.clear(screen.getByRole('searchbox'));
    await search(user, 'Pune');
    await heading('Pune, IN');
    await act(async () => releaseSlow());

    expect(screen.getByRole('heading', { name: 'Pune, IN' })).toBeInTheDocument();
    expect(screen.queryByText(/Slowtown/)).not.toBeInTheDocument();
  });

  it('saves recent and favourite cities', async () => {
    const { user } = setup();
    await search(user, 'Pune');
    await user.click(await screen.findByRole('button', { name: /Add to favourites/ }));
    expect(window.localStorage.getItem(KEYS.recent)).toContain('Pune');
    expect(window.localStorage.getItem(KEYS.favourites)).toContain('Pune');
    expect(screen.getByRole('region', { name: 'Favourites cities' })).toHaveTextContent(
      'Pune, IN',
    );
  });

  it('ignores corrupted saved cities', () => {
    window.localStorage.setItem(KEYS.recent, '{broken');
    window.localStorage.setItem(KEYS.favourites, '[null,{"name":5}]');
    setup();
    expect(screen.queryByRole('region', { name: /cities/ })).not.toBeInTheDocument();
  });

  it('asks for location only on click', async () => {
    const getPosition = vi.fn((ok) =>
      ok({ coords: { latitude: 17.4, longitude: 78.5 } }),
    );
    stubLocation(getPosition);
    const { user } = setup();
    expect(getPosition).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Use my location' }));
    expect(await heading('Home, IN')).toBeInTheDocument();
  });

  it('explains a denied location request', async () => {
    stubLocation((ok, fail) => fail({ code: 1 }));
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Use my location' }));
    expect(screen.getByRole('alert')).toHaveTextContent('denied');
  });
});
