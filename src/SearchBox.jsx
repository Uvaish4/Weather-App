import React, { useState } from 'react';
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";


export default function SearchBox({updateInfo}){
  let[city,setCity]=useState("");
  let[error,setError]=useState(false);

  const API_URL="https://api.openweathermap.org/data/2.5/weather";
  const API_KEY="cad6443f3133cf0ddb3c5803a9b910cc";

  let getWeatherInfo=async()=>{
    try{
      let response =await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse=await response.json();
      let result={
              city:jsonResponse.name,
              temperature: jsonResponse.main.temp,
              temperatureMin: jsonResponse.main.temp_min,
              temperatureMax: jsonResponse.main.temp_max,
              humidity: jsonResponse.main.humidity,
              feelsLike: jsonResponse.main.feels_like,
              wind: jsonResponse.wind.speed,
              weather: jsonResponse.weather[0].description,
      };
      console.log("Weather Info: ", result);
      return result;
    }
    catch(err){
      throw err;
    }
  }

  let handleChange=(evt)=>{ 
    setCity(evt.target.value);
  }
  let handleSubmit=async(evt)=>{
    try{
    evt.preventDefault();
      console.log("Searching weather for:", city);
      setCity(""); // Clear the input after submission
      let newInfo=await getWeatherInfo();// Call the function to fetch weather info
      updateInfo(newInfo);
    }catch{
      setError(true);
    }
  }
    return(
        <div>
           <h3 className="text-xl md:text-3xl font-semibold text-gray-200 my-6">
             Search for weather
           </h3>
           <form onSubmit={handleSubmit}>
             <input
              id="city"
              type="text"
              placeholder="Enter City Name"
              value={city}
              onChange={handleChange}
              required
              className="w-80 px-4 py-2 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-300 focus:outline-none transition-all duration-300 shadow-sm hover:shadow-md"/><br/>
            <button className="px-6 py-2 border-2 border-blue-500 text-gray-400 font-semibold rounded-lg transition-all duration-300 hover:bg-blue-500 hover:text-white hover:shadow-lg mt-6">
                Search Weather
              </button>
             {error && <p style={{color:"red"}}>Error fetching weather data. Please try again.</p>}
           </form>
        </div>
    );
}