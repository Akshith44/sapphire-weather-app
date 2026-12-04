
import React, { useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack
} from "@mui/material";

// Material UI Weather Icons
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import CloudIcon from "@mui/icons-material/Cloud";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";

function InfoBox({ weather }) {
  const [unit, setUnit] = useState("C");

  // Celsius and Fahrenheit conversion
  const temperature =
    unit === "C"
      ? weather.temperature
      : (weather.temperature * 9) / 5 + 32;

  const tempMin =
    unit === "C"
      ? weather.tempMin
      : (weather.tempMin * 9) / 5 + 32;

  const tempMax =
    unit === "C"
      ? weather.tempMax
      : (weather.tempMax * 9) / 5 + 32;

  const symbol = unit === "C" ? "°C" : "°F";

  // Weather conditions
  const description = weather.description.toLowerCase();

  const isFreezing = weather.temperature <= 0;
  const isSunny = description.includes("clear");

  const isThunderstorm =
    description.includes("thunderstorm");

  const isRain =
    description.includes("rain") ||
    description.includes("drizzle");

  const isSnow = description.includes("snow");

  const isCloudy = description.includes("cloud");

  const isAirCondition =
    description.includes("smoke") ||
    description.includes("haze") ||
    description.includes("mist") ||
    description.includes("fog");

  // Temperature text color
  const temperatureColor = isFreezing
    ? "#1565C0"
    : weather.temperature > 30
    ? "red"
    : weather.temperature < 10
    ? "blue"
    : "black";

  // Dynamic background
  const backgroundColor = isFreezing
    ? "#D6F0FF"
    : isSunny
    ? "#FFF3CD"
    : isThunderstorm
    ? "#D5DCE5"
    : isRain
    ? "#DCEEFF"
    : isSnow
    ? "#EAF7FF"
    : isAirCondition
    ? "#E0E7EF"
    : isCloudy
    ? "#E9ECEF"
    : "#F5F5F5";

  // Dynamic Material UI weather icon
  let WeatherIcon = CloudIcon;
  let iconColor = "#78909C";

  if (isFreezing || isSnow) {
    WeatherIcon = AcUnitIcon;
    iconColor = "#1565C0";
  } else if (isThunderstorm) {
    WeatherIcon = ThunderstormIcon;
    iconColor = "#546E7A";
  } else if (isSunny) {
    WeatherIcon = WbSunnyIcon;
    iconColor = "#FFB300";
  } else if (isRain) {
    WeatherIcon = WaterDropIcon;
    iconColor = "#1976D2";
  } else if (isAirCondition) {
    WeatherIcon = AirIcon;
    iconColor = "#607D8B";
  }

  return (
    <Card
      sx={{
        maxWidth: 400,
        width: "100%",
        margin: "30px auto",
        borderRadius: 3,
        boxShadow: 4,
        backgroundColor: backgroundColor,
        transition: "background-color 0.3s ease"
      }}
    >
      {/* Freezing Weather Message */}
      {isFreezing && (
        <Stack alignItems="center" sx={{ pt: 2 }}>
          <Typography
            color="primary"
            fontWeight="bold"
          >
            Freezing Weather!
          </Typography>
        </Stack>
      )}

      {/* Dynamic Weather Icon */}
      <Stack alignItems="center" sx={{ pt: 2 }}>
        <WeatherIcon
          sx={{
            fontSize: 85,
            color: iconColor
          }}
        />
      </Stack>

      <CardContent sx={{ textAlign: "center" }}>

        {/* City and Country */}
        <Typography variant="h5" gutterBottom>
          {weather.city}, {weather.country}
        </Typography>

        {/* Temperature */}
        <Typography
          variant="h3"
          sx={{
            color: temperatureColor,
            fontWeight: "bold"
          }}
        >
          {temperature.toFixed(1)} {symbol}
        </Typography>

        {/* Weather Description */}
        <Typography variant="h6" gutterBottom>
          {weather.description}
        </Typography>

        {/* Celsius and Fahrenheit Buttons */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ my: 2 }}
        >
          <Button
            variant={unit === "C" ? "contained" : "outlined"}
            onClick={() => setUnit("C")}
          >
            Celsius
          </Button>

          <Button
            variant={unit === "F" ? "contained" : "outlined"}
            onClick={() => setUnit("F")}
          >
            Fahrenheit
          </Button>
        </Stack>

        {/* Weather Details */}
        <Typography>
          Minimum Temperature: {tempMin.toFixed(1)} {symbol}
        </Typography>

        <Typography>
          Maximum Temperature: {tempMax.toFixed(1)} {symbol}
        </Typography>

        <Typography>
          Humidity: {weather.humidity}%
        </Typography>

        <Typography>
          Wind Speed: {weather.windSpeed} m/s
        </Typography>

      </CardContent>
    </Card>
  );
}

export default InfoBox;

