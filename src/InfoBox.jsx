import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({info}){
    const INIT_URL="https://images.unsplash.com/photo-1545134969-8debd725b007?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGR1c3R5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const HOT_URL="https://images.unsplash.com/photo-1588023986018-93bffb01ad2b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGhvdCUyMHdoZWF0aGVyJTIwc3VufGVufDB8fDB8fHww";
    const COLD_URL="https://media.istockphoto.com/id/1453736466/photo/vertical-shot-of-the-road-with-trees-on-a-snowy-gloomy-day.webp?a=1&b=1&s=612x612&w=0&k=20&c=_r50w1iX4OXUcIdkVPGagB6-mz5JopkIONI1JDaWZyY=";
    const RAINY_URL="https://media.istockphoto.com/id/2151002398/photo/rain-drops-falling-down-from-the-roof-at-night.jpg?s=2048x2048&w=is&k=20&c=43TKeF1Z7GOQdgA_rW3OTizDC-CfCHWyUfi4I57ZeXk=";

  return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br">
    {/* Heading */}
    <h3 className="text-4xl font-semibold text-gray-200 tracking-wide mb-10">
      Weather Information
    </h3>

    {/* Weather Card */}
    <div
      className={`w-80 rounded-3xl shadow-xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-6xl 
        ${
          info.humidity > 80
            ? "bg-blue-200"
            : info.temperature > 28
            ? "bg-yellow-300"
            : "bg-cyan-400"
        }`}
    >
      {/* Weather Image */}
      <img
        className="w-full h-64 object-cover"
        src={
          info.humidity > 80
            ? RAINY_URL
            : info.temperature > 28
            ? HOT_URL
            : COLD_URL
        }
        alt="Weather"
      />

      {/* Card Content */}
      <div className="p-5 text-white">
        {/* City + Animated Icon */}
        <h4 className="text-2xl font-bold flex items-center justify-center gap-3 mb-4">
          {info.city}
          <span
            className="animate-bounce"
          >
            {info.humidity > 80 ? (
              <ThunderstormIcon className="text-white text-2xl" />
            ) : info.temperature > 28 ? (
              <SunnyIcon className="text-white text-2xl" />
            ) : (
              <AcUnitIcon className="text-white text-2xl" />
            )}
          </span>
        </h4>

        {/* Weather Details */}
        <div className="space-y-2 text-sm text-center">
          <p>🌡️ <span className="font-medium">Temperature:</span> {info.temperature}&deg;C</p>
          <p>💧 <span className="font-medium">Humidity:</span> {info.humidity}%</p>
          <p>🤔 <span className="font-medium">Feels Like:</span> {info.feelsLike}&deg;C</p>
          <p>⬇️ <span className="font-medium">Min Temp:</span> {info.temperatureMin}&deg;C</p>
          <p>⬆️ <span className="font-medium">Max Temp:</span> {info.temperatureMax}&deg;C</p>
          <p>🌬️ <span className="font-medium">Wind Speed:</span> {info.wind} m/s</p>
          <p>🌦️ <span className="font-medium">Weather:</span> {info.weather}, feels like {info.weather}</p>
        </div>
      </div>
    </div>
  </div>
);


    
  //   return(
  //       <div>
  //         <h3 className="text-4xl font-semibold text-gray-700 tracking-wide my-4-4">
  //             Weather Information
  //           </h3>


  //           <div className="flex justify-center items-center h-screen">
  //               <div className="text-white p-3vw shadow-lg w-74 text-center">
  //                 <Card sx={{ maxWidth: 345 }}>
  //                <CardMedia
  //                 sx={{ height:300 }}
  //                 image={
  //                   info.humidity>80
  //                   ?RAINY_URL
  //                   :info.temperature>28
  //                   ? HOT_URL
  //                   :COLD_URL
  //                 }
  //                 title="green iguana"
  //               />
  //               <CardContent>
  //                 <Typography gutterBottom variant="h5" component="div">
  //                 {info.city}&nbsp;{
  //                   info.humidity>80
  //                   ?<ThunderstormIcon/>
  //                   :info.temperature>28
  //                   ?<SunnyIcon/>
  //                   :<AcUnitIcon/>
  //                 }
  //                 </Typography>
  //                 <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
  //                     <p>Temperature={info.temperature}&deg;C</p>
  //                     <p>Humidity={info.humidity}</p>
  //                     <p>Feels Like={info.feelsLike}&deg;C</p>
  //                     <p>Min Temperature={info.temperatureMin}&deg;C</p>
  //                     <p>Max Temperature={info.temperatureMax}&deg;C</p>
  //                     <p>Wind Speed={info.wind} m/s</p>
  //                     <p>The Weather can be described as {info.weather}feels like {info.weather}.</p>
  //                 </Typography>
  //               </CardContent>
  //             </Card>
  //               </div>
  //           </div>
  //       </div>
  //  );
}