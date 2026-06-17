import { API_BASE_URL } from '../config/api'
import axios from 'axios';

export async function getWeatherForecast({ fromDate, toDate } = {}) {
  const searchParams = new URLSearchParams()

  if (fromDate) {
    searchParams.set('fromDate', fromDate)
  }

  if (toDate) {
    searchParams.set('toDate', toDate)
  }

  const queryString = searchParams.toString()
  const url = `${API_BASE_URL}/GetWeatherForecast${queryString ? `?${queryString}` : ''}`

  const response = await axios.get(url, {
    headers: {
      Accept: 'application/json',
    },
  })
console.log('API response:', response) // Debugging log
  if (response.status !== 200) {
    throw new Error(`Weather forecast request failed: ${response.status}`)
  }

  return response.data
}
export async function addWeatherForecast({ name } = {}) {
  const searchParams = new URLSearchParams()

  if (name) {
    searchParams.set('name', name)
  }

  const employee = {
  name: name,
  dept: "IT"
};
  const url = `${API_BASE_URL}/AddWeatherForecast`

  const response = await axios.post(url, employee, {
    headers: {
      Accept: 'text/plain',
      'Content-Type': 'application/json',
    },
  })

  if (response.status !== 200) {
    throw new Error(`Weather forecast request failed: ${response.status}`)
  }

  return response.data
}