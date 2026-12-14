import { useState, useEffect } from 'react'
import axios from 'axios'

const api_key = import.meta.env.VITE_WEATHER_KEY
// muuttujassa api_key on nyt käynnistyksessä annettu API-avaimen arvo

const PrintLanguages = (props) => {
  return (

    <ul>

      {Object.entries(props.languages).map(([key, value]) => (
        <li key={key}>{value}</li>
      ))}
    </ul >

  )
}

const ShowWeather = (props) => {
  const [weatherInfo, setWeatherInfo] = useState(null)

  useEffect(() => {
    console.log('fetching weather for ', props.capitalName[0])
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?lat=${props.capitalInfo.latlng[0]}&lon=${props.capitalInfo.latlng[1]}&appid=${api_key}&units=metric`)
      .then(response => {
        setWeatherInfo(response.data)
      })
  }
    , [])


  if (weatherInfo === null) {
    return (
      <p>Fetching weather, please wait...</p>
    )
  }
  return (
    <div>
      <p>Temperature {weatherInfo.main.temp} Celsius</p>
      <img src={`https://openweathermap.org/payload/api/media/file/${weatherInfo.weather[0].icon}.png`} />
      <p>Wind {weatherInfo.wind.speed} m/s</p>
    </div>
  )
}


const CreateCountyPage = (props) => {
  return (
    <div>
      <h1> {props.country.name.common} </h1>
      <p>Capital {props.country.capital}</p>
      <p>Area {props.country.area}</p>
      <h2>Languages</h2>
      <PrintLanguages languages={props.country.languages} />
      <img src={props.country.flags.png} />
      <h2>Weather in {props.country.capital}</h2>
      <ShowWeather capitalInfo={props.country.capitalInfo} capitalName={props.country.capital} />
    </div>
  )

}

const FancyButton = (props) => {
  const handleClick = (countrytoShow) => {
    console.log('clikded on ', countrytoShow.name.common),
      props.setNewFilter(countrytoShow.name.common)
  }

  return (
    <button
      onClick={() =>
        handleClick(props.country)}>
      Show
    </button>
  )
}

const ShowCountries = (props) => {
  if (props.filteredCountires.length === 0) {
    return (
      <p>no matches! </p>
    )
  }

  else if (props.filteredCountires.length === 1) {

    return (
      <CreateCountyPage country={props.filteredCountires[0]} />
    )
  }

  else if (props.filteredCountires.length > 10) {
    return (
      <p>
        Too many matches, specify another filter
      </p>
    )
  }
  else {
    return (
      <ul>
        {props.filteredCountires.map(country =>
          <li key={country.name.official}>{country.name.common}
            <FancyButton country={country} setNewFilter={props.setNewFilter} />
          </li >
        )}
      </ul >
    )
  }
}



const App = () => {
  const [newFilter, setNewFilter] = useState('')
  const [allCountries, setAllCountries] = useState([])
  const [filteredCountires, setFilteredCountries] = useState([])

  useEffect(() => {

    // skip if no filter
    if (newFilter) {
      setFilteredCountries(allCountries.filter((country) => country.name.common.toLowerCase().includes(newFilter.toLowerCase())))
    }
    else {
      console.log('fetching initial countries...')
      axios
        .get(`https://studies.cs.helsinki.fi/restcountries/api/all`)
        .then(response => {
          setAllCountries(response.data)
        })
    }
  }
    , [newFilter])

  const handleFilterChange = (event) => {
    console.log("filter: " + event.target.value)
    setNewFilter(event.target.value)
  }

  return (
    <div>
      find countries <input value={newFilter} onChange={handleFilterChange} />
      <ShowCountries filteredCountires={filteredCountires} setNewFilter={setNewFilter} />
    </div>
  )
}
export default App
