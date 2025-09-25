import{useState}from "react";
import SearchBox from './SearchBox'
import InfoBox from './InfoBox';
export default function WeatherrApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        temperature: "24.84",
        temperatureMin: "22.00",
        temperatureMax: "26.00",
        humidity: "60",
        feelsLike: "25.00",
        wind: "5.0",
        weather: "clear",
    });
    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);
    }
    return(
       <div className="relative h-screen w-screen">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: "url('/bg.jpg')" }}
  ></div>

  {/* Optional dark overlay to make text readable */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Foreground content */}
  <div className="relative z-10 flex justify-between items-center h-full px-10">
    <h2 className="text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-yellow-300">
      Weather App
    </h2>
    <SearchBox updateInfo={updateInfo} />
    <InfoBox info={weatherInfo} />
  </div>
</div>

    );
}