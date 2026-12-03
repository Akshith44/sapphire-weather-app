


import React, { useState } from "react";
import {
  TextField,
  Button,
  Stack
} from "@mui/material";

function SearchBox({ onSearch }) {

  const [city, setCity] = useState("");

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedCity = city.trim();

    if (trimmedCity.length < 2) {
      return;
    }

    onSearch(trimmedCity);
    setCity("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ maxWidth: 400, margin: "auto", padding: 3 }}>

        <TextField
          label="Enter City Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
          error={city.length > 0 && city.trim().length < 2}
          helperText={
            city.length > 0 && city.trim().length < 2
              ? "Please enter at least 2 characters"
              : "Enter a city to check its weather"
          }
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
        >
          Search Weather
        </Button>

      </Stack>
    </form>
  );
}

export default SearchBox;
