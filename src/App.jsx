
import React, { useState, useEffect } from "react";
import { Alert, Container, Typography } from "@mui/material";

import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";
import { getWeatherInfo } from "./weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  // Search weather for a city
  const handleSearch = async (city) => {
    try {
      setError("");
      setWeather(null);

      const data = await getWeatherInfo(city);

      setWeather(data);
      setLastUpdated(new Date().toLocaleString());

    } catch (err) {
      setWeather(null);
      setError(
        "City not found or network error. Please try again."
      );
    }
  };

  // Automatically load Hyderabad weather
  useEffect(() => {
    handleSearch("Hyderabad");
  }, []);

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>

      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold" }}
      >
        Weather Application
      </Typography>

      {/* City Search */}
      <SearchBox onSearch={handleSearch} />

      {/* Error Alert */}
      {error && (
        <Alert
          severity="error"
          sx={{ mt: 2, mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {/* Weather Information */}
      {weather && (
        <>
          <InfoBox weather={weather} />

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 2, color: "text.secondary" }}
          >
            Last Updated: {lastUpdated}
          </Typography>
        </>
      )}

    </Container>
  );
}

export default App;
  