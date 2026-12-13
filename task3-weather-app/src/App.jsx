import CityLists from './components/CityLists.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import ForecastList from './components/ForecastList.jsx';
import SearchBar from './components/SearchBar.jsx';
import StatusMessage from './components/StatusMessage.jsx';
import UnitToggle from './components/UnitToggle.jsx';
import { useGeolocation } from './hooks/useGeolocation.js';
import { useSavedCities } from './hooks/useSavedCities.js';
import { useWeather } from './hooks/useWeather.js';
import { hasCity } from './utils/cities.js';
import { selectTheme } from './utils/conditions.js';
import styles from './App.module.css';

export default function App() {
  const { recent, favourites, unit, setUnit, remember, toggle } = useSavedCities();
  const { status, report, error, canRetry, load, fail, retry } = useWeather(remember);
  const { locating, locate, cancel } = useGeolocation(load, fail);
  const theme = report ? selectTheme(report.conditionId, report.isNight) : 'default';

  function search(target) {
    cancel();
    load(target);
  }

  return (
    <div className={styles.background} data-theme={theme}>
      <main className={styles.page}>
        <header className={styles.header}>
          <h1>Weather</h1>
          <UnitToggle unit={unit} onChange={setUnit} />
        </header>
        <SearchBar
          onSearch={search}
          onEmpty={() => {
            cancel();
            fail('empty');
          }}
          onLocate={locate}
          locating={locating}
        />
        <CityLists favourites={favourites} recent={recent} onSelect={search} />
        {status === 'success' ? (
          <>
            <CurrentWeather
              report={report}
              unit={unit}
              isFavourite={hasCity(favourites, report.city)}
              onToggleFavourite={() => toggle(report.city)}
            />
            <ForecastList days={report.days} unit={unit} />
          </>
        ) : (
          <StatusMessage
            status={status}
            error={error}
            onRetry={canRetry ? retry : null}
          />
        )}
        <footer className={styles.footer}>
          Weather data provided by{' '}
          <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">
            OpenWeather
          </a>
        </footer>
      </main>
    </div>
  );
}
