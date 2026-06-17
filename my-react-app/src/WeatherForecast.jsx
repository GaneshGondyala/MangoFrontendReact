import { useEffect, useState } from 'react'
import { addWeatherForecast, getWeatherForecast } from './services/weatherForecastService'

export default function WeatherForecast() {
  const [forecasts, setForecasts] = useState([])
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [name, setName] = useState('')
  const [selectedRange, setSelectedRange] = useState({ fromDate: '', toDate: '' })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function loadWeatherForecast() {
    setIsLoading(true)
    setError('')
    try {
      const data = await getWeatherForecast(selectedRange)
      console.log('Fetched forecasts:', data) // Debugging log
      setForecasts(filterForecastsByDateRange(data, selectedRange))
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadWeatherForecast()
  }, [selectedRange])

  function handleSubmit(event) {
    event.preventDefault()

    if (fromDate && toDate && fromDate > toDate) {
      setError('From date cannot be after to date')
      return
    }

    setSelectedRange({ fromDate, toDate })
  }

  function handleClear() {
    setFromDate('')
    setToDate('')
    setMessage('')
    setSelectedRange({ fromDate: '', toDate: '' })
  }

  async function handleAddForecast() {
    const forecastName = name.trim()

    if (!forecastName) {
      setError('Name cannot be empty')
      return
    }

    setError('')
    setMessage('')

    try {
      const result = await addWeatherForecast({ name: forecastName })
      setName('')
      setMessage(result)
      await loadWeatherForecast()
    } catch (err) {
      setError(`Failed to add forecast: ${err.message}`)
    }
  }

  if (isLoading) {
    return <p>Loading weather forecast...</p>
  }

  return (
    <section className="weather-forecast">
      <h2>Weather Forecast</h2>

      <form className="weather-filters" onSubmit={handleSubmit}>
        <label>
          From
          <input
            type="date"
            value={fromDate}
            onChange={(event) => setFromDate(event.target.value)}
          />
        </label>

        <label>
          To
          <input
            type="date"
            value={toDate}
            onChange={(event) => setToDate(event.target.value)}
          />
        </label>
        <input
          type="text"
          value={name}
          placeholder="Enter name"
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit">Apply</button>
        <button type="button" onClick={handleAddForecast}>
          Add Forecast
        </button>
    
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </form>

      {error && <p className="weather-error">{error}</p>}
      {message && <p>{message}</p>}

      {!error && forecasts.length === 0 && <p>No forecasts found.</p>}

      <div className="weather-list">
        {forecasts.map((forecast) => (
          <article className="weather-card" key={forecast.date}>
            <h3>{forecast.date}</h3>
            <p>{forecast.summary}</p>
            <p>{forecast.temperatureC} C</p>
            <p>{forecast.temperatureF} F</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function filterForecastsByDateRange(forecasts, { fromDate, toDate }) {
  if (!fromDate && !toDate) {
    return forecasts
  }

  return forecasts.filter((forecast) => {
    const forecastDate = forecast.date?.slice(0, 10)

    if (!forecastDate) {
      return false
    }

    if (fromDate && forecastDate < fromDate) {
      return false
    }

    if (toDate && forecastDate > toDate) {
      return false
    }

    return true
  })
}
