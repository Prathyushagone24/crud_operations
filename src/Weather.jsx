import React, { useState } from 'react'

const Weather = () => {

    let [search,setSearch]=useState("")
    let [weather,setWeather]=useState({})
    let [error,setError]=useState(false)

    let key="95655f04befedf824625e1232dd74588"
    let base="https://api.openweathermap.org/data/2.5/weather"

    function getWeather(){
            fetch(`${base}?q=${search}&appid=${key}&units=metric`)
            .then(res=>res.json()).then(data=>{
                console.log(data)
                if(data.cod==="404")
                    setError(true)
                else
                    setError(false)
                setWeather(data)
                setSearch("")
            })
    }

  return (
  <div className="weather-container">
    <div className="search-section">
      <input 
        type="text" 
        placeholder='Search city' 
        onChange={e=>setSearch(e.target.value)} 
        value={search}
      />
      <button onClick={getWeather}>Search</button>
    </div>
    {error && <p className="error">City Not Found</p>}
    
    {weather.main && (
      <div className="weather-info">
        <p>City name is <b>{weather.name}-{weather.coord.lat} latitude and {weather.coord.lon} longitude</b></p>
        <p>Temperature: {weather.main.temp} <sup>o</sup>C</p>
        <p>Max_Temp: {weather.main.temp_max} <sup>o</sup>C and Min_Temp: {weather.main.temp_min} <sup>o</sup>C</p>
        <div className="weather-details">
          <p className="temp-item">Description: {weather.weather[0].description} 🌙🌤️🌦️</p>
          <p className="temp-item">Humidity: {weather.main.humidity}%</p>
          <p className="temp-item">Pressure: {weather.main.pressure} hPa </p>
        </div>
      </div>
    )}
  </div>

  )
}

export default Weather


/*
<div>
      <input type="text" placeholder='Search city' onChange={e=>setSearch(e.target.value)} value={search}/>
      <button onClick={getWeather}>Search</button>
     {error &&  <p style={{color:"red"}}>City Not Found</p>}
     
      {weather.main && (
        <>
        <p>City name is <b>{weather.name}-{weather.coord.lat} latitude and {weather.coord.lon} longitude</b></p>
        <p>Temperature: {weather.main.temp} <sup>o</sup>C</p>
        <p>Max_Temp: {weather.main.temp_max}  <sup>o</sup>C and Min_Temp: {weather.main.temp_min}  <sup>o</sup>C</p>
        <p>Description: {weather.weather[0].description} &nbsp;
          Humidity: {weather.main.humidity} &nbsp;
          Pressure: {weather.main.pressure} &nbsp;
        </p>

        </>
      )}
    </div>
*/