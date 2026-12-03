
import React, { useState } from "react";

import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Stack
} from "@mui/material";

import AcUnitIcon from "@mui/icons-material/AcUnit";

function InfoBox({ weather }) {
  const [unit, setUnit] = useState("C");

  // Convert Celsius to Fahrenheit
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

  // Check freezing temperature using Celsius
  const isFreezing = weather.temperature <= 0;

  // Temperature text color
  const temperatureColor = isFreezing
    ? "#1565C0"
    : weather.temperature > 30
    ? "red"
    : weather.temperature < 10
    ? "blue"
    : "black";

  // Dynamic background
  const description = weather.description.toLowerCase();

  const backgroundColor = isFreezing
    ? "#D6F0FF"
    : description.includes("clear")
    ? "#FFF3CD"
    : description.includes("cloud")
    ? "#E9ECEF"
    : description.includes("rain")
    ? "#DCEEFF"
    : description.includes("snow")
    ? "#EAF7FF"
    : description.includes("mist") ||
      description.includes("haze") ||
      description.includes("fog")
    ? "#E0E7EF"
    : "#F5F5F5";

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
      {/* Winter Snowflake Icon */}
      {isFreezing && (
        <Stack alignItems="center" sx={{ pt: 2 }}>
          <AcUnitIcon
            sx={{ fontSize: 55, color: "#1565C0" }}
          />
          <Typography color="primary" fontWeight="bold">
            Freezing Weather!
          </Typography>
        </Stack>
      )}

      {/* Weather Icon */}
      {weather.icon && (
        <CardMedia
          component="img"
          image={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
          sx={{
            width: 120,
            height: 120,
            objectFit: "contain",
            margin: "auto"
          }}
        />
      )}

      <CardContent sx={{ textAlign: "center" }}>

        {/* City */}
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

        {/* Temperature Unit Buttons */}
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
