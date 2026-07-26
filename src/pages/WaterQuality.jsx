import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import ScienceIcon from "@mui/icons-material/Science";
import AirIcon from "@mui/icons-material/Air";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import OpacityIcon from "@mui/icons-material/Opacity";

import CircularScore from "../components/CircularScore";

import { calculateWaterQualityScore } from "../services/analyzer";
import { getRecommendations } from "../services/recommendation";

function WaterQuality() {
  const navigate = useNavigate();

  const [latestLog, setLatestLog] = useState(null);

  useEffect(() => {
    const logs =
      JSON.parse(localStorage.getItem("waterLogs")) || [];

    if (logs.length > 0) {
      setLatestLog(logs[logs.length - 1]);
    }
  }, []);

  if (!latestLog) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Paper
          elevation={5}
          sx={{
            p: 5,
            borderRadius: 5,
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
          >
            Water Quality Dashboard
          </Typography>

          <Typography
            sx={{ mt: 2, mb: 3 }}
            color="text.secondary"
          >
            No water quality records available.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/waterlog")}
          >
            Add Water Log
          </Button>
        </Paper>
      </Container>
    );
  }

  const analysis =
    calculateWaterQualityScore(latestLog);

  const recommendations =
    getRecommendations(latestLog);

  const overall = (() => {
    if (analysis.score >= 90)
      return {
        label: "Excellent",
        color: "success",
      };

    if (analysis.score >= 70)
      return {
        label: "Good",
        color: "info",
      };

    if (analysis.score >= 50)
      return {
        label: "Warning",
        color: "warning",
      };

    return {
      label: "Critical",
      color: "error",
    };
  })();

  function ParameterCard({
    title,
    value,
    icon,
    result,
  }) {
    return (
      <Card
        elevation={4}
        sx={{
          borderRadius: 4,
          height: "100%",
        }}
      >
        <CardContent>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            {icon}

            <Typography
              fontWeight="bold"
            >
              {title}
            </Typography>
          </Stack>

          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ mt: 2 }}
          >
            {value}
          </Typography>

          <Chip
            sx={{ mt: 2 }}
            label={result.status}
            color={result.color}
          />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 2 }}
          >
            {result.recommendation}
          </Typography>

        </CardContent>
      </Card>
    );
  }

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: 5,
      }}
    >

      <Paper
        elevation={6}
        sx={{
          mb: 5,
          p: 5,
          borderRadius: 5,
          background:
            "linear-gradient(135deg,#1565C0,#42A5F5)",
          color: "white",
        }}
      >
        <Stack
          direction={{
            xs: "column",
            md: "row",
          }}
          justifyContent="space-between"
          alignItems="center"
          spacing={4}
        >

          <Box>

            <Typography
              variant="h3"
              fontWeight="bold"
            >
              🌊 Water Quality Dashboard
            </Typography>

            <Typography
              sx={{
                mt: 1,
                opacity: 0.9,
              }}
            >
              BananaFloc Smart Guide
            </Typography>

            <Chip
              sx={{
                mt: 3,
              }}
              label={overall.label}
              color={overall.color}
            />

          </Box>

          <CircularScore
            score={analysis.score}
          />

        </Stack>

      </Paper>

      <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={4}>
    <ParameterCard
      title="Temperature"
      value={`${latestLog.temperature} °C`}
      icon={<ThermostatIcon color="error" />}
      result={analysis.temperature}
    />
  </Grid>

  <Grid item xs={12} md={6} lg={4}>
    <ParameterCard
      title="pH"
      value={latestLog.ph}
      icon={<ScienceIcon color="primary" />}
      result={analysis.ph}
    />
  </Grid>

  <Grid item xs={12} md={6} lg={4}>
    <ParameterCard
      title="Dissolved Oxygen"
      value={`${latestLog.dissolvedOxygen} mg/L`}
      icon={<AirIcon color="success" />}
      result={analysis.oxygen}
    />
  </Grid>

  <Grid item xs={12} md={6} lg={4}>
    <ParameterCard
      title="Ammonia"
      value={`${latestLog.ammonia} mg/L`}
      icon={<WarningAmberIcon color="warning" />}
      result={analysis.ammonia}
    />
  </Grid>

  <Grid item xs={12} md={6} lg={4}>
    <ParameterCard
      title="Nitrite"
      value={`${latestLog.nitrite} mg/L`}
      icon={<OpacityIcon color="info" />}
      result={analysis.nitrite}
    />
  </Grid>

  <Grid item xs={12} md={6} lg={4}>
    <Card
      elevation={4}
      sx={{
        borderRadius: 4,
        height: "100%",
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          fontWeight="bold"
          gutterBottom
        >
          Overall Health
        </Typography>

        <Typography
          variant="h3"
          fontWeight="bold"
        >
          {analysis.score}%
        </Typography>

        <Chip
          sx={{ mt: 2 }}
          label={overall.label}
          color={overall.color}
        />

        <Divider sx={{ my: 2 }} />

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Overall pond condition calculated from
          temperature, pH, dissolved oxygen,
          ammonia and nitrite.
        </Typography>
      </CardContent>
    </Card>
  </Grid>

</Grid>

{/* SMART RECOMMENDATIONS */}

<Paper
  elevation={5}
  sx={{
    mt: 5,
    p: 4,
    borderRadius: 5,
  }}
>
  <Typography
    variant="h5"
    fontWeight="bold"
    gutterBottom
  >
    🤖 Smart Recommendations
  </Typography>

  <Divider sx={{ mb: 3 }} />

  <Stack spacing={2}>
    {recommendations.map((item, index) => (
      <Alert
        key={index}
        severity={item.type}
      >
        <Typography fontWeight="bold">
          {item.title}
        </Typography>

        {item.message}
      </Alert>
    ))}
  </Stack>
</Paper>

{/* LATEST WATER LOG */}

<Paper
  elevation={5}
  sx={{
    mt: 5,
    p: 4,
    borderRadius: 5,
  }}
>
  <Typography
    variant="h5"
    fontWeight="bold"
    gutterBottom
  >
    📋 Latest Water Log
  </Typography>

  <Divider sx={{ mb: 3 }} />

  <Grid container spacing={3}>

    <Grid item xs={12} md={6}>
      <Typography>
        <strong>Date:</strong> {latestLog.date}
      </Typography>

      <Typography sx={{ mt: 1 }}>
        <strong>Temperature:</strong>{" "}
        {latestLog.temperature} °C
      </Typography>

      <Typography sx={{ mt: 1 }}>
        <strong>pH:</strong> {latestLog.ph}
      </Typography>
    </Grid>

    <Grid item xs={12} md={6}>
      <Typography>
        <strong>Dissolved Oxygen:</strong>{" "}
        {latestLog.dissolvedOxygen} mg/L
      </Typography>

      <Typography sx={{ mt: 1 }}>
        <strong>Ammonia:</strong>{" "}
        {latestLog.ammonia} mg/L
      </Typography>

      <Typography sx={{ mt: 1 }}>
        <strong>Nitrite:</strong>{" "}
        {latestLog.nitrite} mg/L
      </Typography>
    </Grid>

  </Grid>
</Paper>

<Stack
  direction={{
    xs: "column",
    sm: "row",
  }}
  spacing={2}
  justifyContent="center"
  sx={{
    mt: 5,
  }}
>
  <Button
    variant="outlined"
    onClick={() => navigate("/waterlog")}
  >
    Add Water Log
  </Button>

  <Button
    variant="contained"
    onClick={() => navigate("/analytics")}
  >
    View Analytics
  </Button>

  <Button
    variant="contained"
    color="success"
    startIcon={<ArrowBackIcon />}
    onClick={() => navigate("/")}
  >
    Back to Dashboard
  </Button>
</Stack>

</Container>
);
}

export default WaterQuality;