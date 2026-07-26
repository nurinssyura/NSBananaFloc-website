import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
} from "@mui/material";

function WaterLog() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    temperature: "",
    ph: "",
    dissolvedOxygen: "",
    ammonia: "",
    nitrite: "",
    alkalinity: "",
    salinity: "",
  });

  const [logs, setLogs] = useState([]);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = () => {
    const savedLogs =
      JSON.parse(localStorage.getItem("waterLogs")) || [];
    setLogs(savedLogs);
  };

  const handleChange = (event) => {
    setData({
      ...data,
      [event.target.name]: event.target.value,
    });
  };

  const saveLog = () => {
    const currentLogs =
      JSON.parse(localStorage.getItem("waterLogs")) || [];

    const newLog = {
      ...data,
      date: new Date().toLocaleString(),
    };

    currentLogs.push(newLog);

    localStorage.setItem(
      "waterLogs",
      JSON.stringify(currentLogs)
    );

    loadLogs();

    alert("Water quality saved successfully!");

    setData({
      temperature: "",
      ph: "",
      dissolvedOxygen: "",
      ammonia: "",
      nitrite: "",
      alkalinity: "",
      salinity: "",
    });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 4 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          💧 Water Log
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Record today's water quality.
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Temperature (°C)"
            name="temperature"
            value={data.temperature}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="pH"
            name="ph"
            value={data.ph}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Dissolved Oxygen (mg/L)"
            name="dissolvedOxygen"
            value={data.dissolvedOxygen}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Ammonia (mg/L)"
            name="ammonia"
            value={data.ammonia}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Nitrite (mg/L)"
            name="nitrite"
            value={data.nitrite}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Alkalinity (mg/L)"
            name="alkalinity"
            value={data.alkalinity}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Salinity (ppt)"
            name="salinity"
            value={data.salinity}
            onChange={handleChange}
            fullWidth
          />

          <Button
            variant="contained"
            color="primary"
            onClick={saveLog}
          >
            Save Water Log
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/")}
          >
            Back to Dashboard
          </Button>
        </Stack>

        <Divider sx={{ my: 4 }} />

        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          📋 Water Log History
        </Typography>

        {logs.length === 0 ? (
          <Typography color="text.secondary">
            No records saved yet.
          </Typography>
        ) : (
          logs
            .slice()
            .reverse()
            .map((log, index) => (
              <Paper
                key={index}
                elevation={2}
                sx={{
                  p: 2,
                  mb: 2,
                  borderRadius: 3,
                  bgcolor: "#f9f9f9",
                }}
              >
                <Typography fontWeight="bold">
                  📅 {log.date}
                </Typography>

                <Typography>
                  🌡 Temperature: {log.temperature} °C
                </Typography>

                <Typography>
                  🧪 pH: {log.ph}
                </Typography>

                <Typography>
                  💨 Dissolved Oxygen: {log.dissolvedOxygen} mg/L
                </Typography>

                <Typography>
                  ☣ Ammonia: {log.ammonia} mg/L
                </Typography>

                <Typography>
                  🧫 Nitrite: {log.nitrite} mg/L
                </Typography>

                <Typography>
                  🧱 Alkalinity: {log.alkalinity} mg/L
                </Typography>

                <Typography>
                  🌊 Salinity: {log.salinity} ppt
                </Typography>
              </Paper>
            ))
        )}
      </Paper>
    </Container>
  );
}

export default WaterLog;