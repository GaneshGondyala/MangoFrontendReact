import { useState } from 'react';
import Navbar from './Navbar';
import WeatherForecast from './WeatherForecast';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div>
      <Navbar onNavigate={setPage} />

      {page === 'home' && <h1>Home</h1>}
      {page === 'weatherForecast' && <WeatherForecast />}
    </div>
  );
}

export default App;