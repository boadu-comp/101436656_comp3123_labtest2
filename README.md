# Weather App

COMP3123 Lab Test 2 

Student: Bakim Boadu  
Student ID: 101436656


## Live Deployment

The Weather App is hosted on Vercel.

- Live Application: https://101436656-comp3123-labtest2.vercel.app
- GitHub Repository: https://github.com/boadu-comp/101436656_comp3123_labtest2


## Project Description

A React weather application that displays current weather information for a searched city. Toronto is loaded by default. The weather information is retrieved from OpenWeatherMap using Axios and RxJS.

## Technologies Used

- React and Vite
- JavaScript and CSS
- Axios
- RxJS
- OpenWeatherMap API
- Postman

## Features

- Search for a city and display current weather conditions.
- Display temperature in Celsius, feels-like temperature, and observed minimum and maximum temperatures.
- Show humidity, pressure, wind speed and direction, visibility, cloud coverage, sunrise, sunset and coordinates.
- Change weather icons and card themes based on conditions and day/night status.
- Display the weather observation time in the city's local time.
- Handle invalid city searches and empty input.
- Responsive desktop and mobile layout.

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/boadu-comp/101436656_comp3123_labtest2.git
   cd 101436656_comp3123_labtest2
   npm install
   ```

2. Obtain a free API key from [OpenWeatherMap](https://home.openweathermap.org/api_keys).
3. Create a `.env.local` file in the project root:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

4. Run the application:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite.

## API

OpenWeatherMap Current Weather API:

```text
GET https://api.openweathermap.org/data/2.5/weather
```

| Parameter | Description |
| --- | --- |
| `q` | City name |
| `appid` | API key |
| `units` | `metric` for Celsius |

Weather data and weather condition icons are provided by [OpenWeatherMap](https://openweathermap.org/).

## React Concepts

- `useState` manages search input, weather data, loading and errors.
- `useEffect` retrieves weather when the search changes.
- Props pass data to `WeatherCard` and the search callback to `SearchBar`.
- RxJS `from()` converts the Axios promise into an observable. The subscription is cleaned up when the effect is rerun or the component unmounts.

## Testing

```bash
npm run lint
npm run build
```

Both commands completed successfully. Manual testing covered Toronto, London, New York, Accra, invalid cities, empty input and the mobile layout. The API returned HTTP 200 OK for Toronto and HTTP 404 Not Found for an invalid city in Postman.

## Screenshots

### Toronto weather dashboard

Current weather for Toronto, Canada, showing broken clouds, temperature, feels-like temperature, observed minimum and maximum temperatures, and detailed measurements.

![Toronto weather dashboard](screenshots/01_toronto.png)

### London weather dashboard

Searching for London, United Kingdom, returns mist and automatically applies the night theme.

![London weather dashboard](screenshots/02_london.png)

### New York weather dashboard

Searching for New York, United States, displays clear sky conditions and the sunny theme.

![New York weather dashboard](screenshots/03_new_york.png)


### Invalid city search

An invalid city name produces the message “City not found. Please try again.”

![Invalid city search](screenshots/05_invalid_city.png)


## Notes

- An active OpenWeatherMap API key and internet connection are required.
- Weather values change as the API updates. 

