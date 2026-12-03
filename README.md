# Sapphire Weather Application

A responsive weather application built using React, Material UI, and the OpenWeatherMap API. It provides real-time weather information for different cities.

## Features

- Search weather by city name.
- Automatically displays Hyderabad weather when the application opens.
- Displays temperature, weather conditions, humidity, and wind speed.
- Shows minimum and maximum temperatures.
- Switch between Celsius and Fahrenheit.
- Dynamic background based on weather conditions.
- Weather icons based on API data.
- Special winter display for temperatures at or below 0°C.
- Displays the last updated date and time.
- Error alerts for invalid cities and API failures.
- Responsive Material UI design.

## Technologies Used

- React.js
- JavaScript
- Material UI
- HTML5
- CSS3
- Vite
- OpenWeatherMap API

## Project Structure

```text
sapphire-weather-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── InfoBox.jsx
│   │   └── SearchBox.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── ButtonTest.jsx
│   ├── index.css
│   ├── main.jsx
│   └── weatherApi.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder.

```bash
cd sapphire-weather-app
```

3. Install dependencies.

```bash
npm install
```

4. Create a `.env` file in the project root directory.

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

5. Start the development server.

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

## API Used

OpenWeatherMap Current Weather API.

Website: https://openweathermap.org/api

## Security

- API keys are stored in environment variables.
- The `.env` file should not be uploaded to GitHub.
- Never publish your actual API key.

## Author

Developed as a Frontend Development Project.

## Project Status

Completed core weather application features and testing.
# sapphire-weather-app
A responsive weather application built using React and Material UI.
