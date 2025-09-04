import { ArrowDown, ArrowUp, Sun, Moon, Cloud, CloudRain, CloudDrizzle, Zap, Snowflake, Eye, ArrowLeft } from "lucide-react";
import Link from "next/link";

const dayWeatherIcons: Record<string, React.ElementType> = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudDrizzle,
  Thunderstorm: Zap,
  Snow: Snowflake,
  Mist: Eye,
  Haze: Eye,
  Fog: Eye,
};

const nightWeatherIcons: Record<string, React.ElementType> = {
  Clear: Moon,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudDrizzle,
  Thunderstorm: Zap,
  Snow: Snowflake,
  Mist: Eye,
  Haze: Eye,
  Fog: Eye,
};


const dayWeatherStyles: Record<string, string> = {
  Clear: "bg-gradient-to-br from-yellow-400 to-orange-500 text-white", // Bright sunny gradient
  Clouds: "bg-gradient-to-br from-gray-400 to-gray-600 text-white", // Cloudy day gradient
  Rain: "bg-gradient-to-br from-blue-500 to-blue-700 text-white", // Rainy day gradient
  Drizzle: "bg-gradient-to-br from-blue-400 to-blue-600 text-white", // Light rain gradient
  Thunderstorm: "bg-gradient-to-br from-purple-600 to-gray-800 text-white", // Storm gradient
  Snow: "bg-gradient-to-br from-gray-100 to-blue-200 text-gray-800", // Snowy day gradient
  Mist: "bg-gradient-to-br from-gray-200 to-gray-400 text-gray-800", // Misty day gradient
  Haze: "bg-gradient-to-br from-yellow-200 to-gray-300 text-gray-800", // Hazy day gradient
  Fog: "bg-gradient-to-br from-gray-300 to-gray-500 text-white", // Foggy day gradient
};

const nightWeatherStyles: Record<string, string> = {
  Clear: "bg-gradient-to-br from-indigo-900 to-purple-900 text-white", // Clear starry night
  Clouds: "bg-gradient-to-br from-gray-700 to-gray-900 text-white", // Cloudy night
  Rain: "bg-gradient-to-br from-slate-600 to-slate-800 text-white", // Rainy night
  Drizzle: "bg-gradient-to-br from-slate-500 to-slate-700 text-white", // Light rain night
  Thunderstorm: "bg-gradient-to-br from-purple-800 to-black text-white", // Storm night
  Snow: "bg-gradient-to-br from-slate-300 to-slate-500 text-white", // Snowy night
  Mist: "bg-gradient-to-br from-gray-600 to-gray-800 text-white", // Misty night
  Haze: "bg-gradient-to-br from-gray-600 to-gray-800 text-white", // Hazy night
  Fog: "bg-gradient-to-br from-gray-600 to-gray-900 text-white", // Foggy night
};

const page = async ({ params }: { params: { name: string } }) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${params.name}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`,
    { next: { revalidate: 600 } }
  );

  const weather = await res.json();

  // Get current time and sunrise/sunset times (all in Unix timestamp)
  const currentTime = Math.floor(Date.now() / 1000);
  const sunrise = weather.sys.sunrise;
  const sunset = weather.sys.sunset;

  // Determine if it's day or night
  const isDay = currentTime >= sunrise && currentTime <= sunset;
  
  // condition could be "Clear", "Clouds", "Rain", etc.
  const condition = weather.weather?.[0]?.main || "Clear";
  
  // Choose the appropriate style based on day/night
  const weatherIcons = isDay ? dayWeatherIcons : nightWeatherIcons;
  const WeatherIcon = weatherIcons[condition] || (isDay ? Sun : Moon);
  const weatherStyles = isDay ? dayWeatherStyles : nightWeatherStyles;
  const styleClass = weatherStyles[condition] || (isDay ? "bg-gray-200 text-black" : "bg-gray-800 text-white");
  
    // Calculate local time
  const utc = Math.floor(Date.now() / 1000); // current UTC time in seconds
  const localTimestamp = utc + weather.timezone; // shift by offset
  const localDate = new Date(localTimestamp * 1000);

  const localTime = localDate.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`${styleClass} max-w-md mx-auto p-8 w-full rounded-lg space-y-4 relative`}>
      <Link href='/' className="absolute -top-14 left-0 flex items-center gap-1"><ArrowLeft size={20}/>Go back</Link>
      <WeatherIcon size={42} className='absolute top-8 right-8'/>
      <h1 className="text-2xl font-bold">{weather.name}</h1>
      <p className="text-5xl font-bold">{weather.main.temp}°</p>
      <p className="text-xl font-bold">{condition}</p>
      <div className="bg-black/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
        <div className="flex items-center gap-2">
          <ArrowDown size={20} />
          <p className="drop-shadow-md">
            {weather.main.temp_min}° / {weather.main.temp_max}°
          </p>
          <ArrowUp size={20} />
        </div>
        <p className="drop-shadow-md">Feels like {weather.main.feels_like}°</p>
        <p>{localTime}</p>
      </div>
    </div>
  );
};

export default page;