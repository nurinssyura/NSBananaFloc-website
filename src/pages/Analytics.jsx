import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  Box,
  Chip,
  Divider,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import ChartCard from "../components/ChartCard";
import SummaryCard from "../components/SummaryCard";
import { calculateWaterQualityScore } from "../services/analyzer";

function Analytics() {
  const navigate = useNavigate();

  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const savedLogs =
      JSON.parse(localStorage.getItem("waterLogs")) || [];

    setLogs(savedLogs);
  }, []);

  if (logs.length === 0) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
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
            📈 Analytics
          </Typography>

          <Typography
            sx={{ mt: 2, mb: 3 }}
            color="text.secondary"
          >
            No water quality records found.
          </Typography>

          <Button
            variant="contained"
            onClick={() =>
              navigate("/waterlog")
            }
          >
            Add Water Log
          </Button>
        </Paper>
      </Container>
    );
  }

  const latest = logs[logs.length - 1];

  const analysis =
    calculateWaterQualityScore(latest);

  const average = (key) => {
    const total = logs.reduce(
      (sum, log) =>
        sum + Number(log[key] || 0),
      0
    );

    return (
      total / logs.length
    ).toFixed(2);
  };

  const maximum = (key) =>
    Math.max(
      ...logs.map((log) =>
        Number(log[key] || 0)
      )
    ).toFixed(2);

  const minimum = (key) =>
    Math.min(
      ...logs.map((log) =>
        Number(log[key] || 0)
      )
    ).toFixed(2);

  return (
    <Container
      maxWidth="xl"
      sx={{ py: 5 }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          mb: 4,
          borderRadius: 5,
          color: "white",
          background:
            "linear-gradient(135deg,#1565C0,#42A5F5)",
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
              📈 Water Quality Analytics
            </Typography>

            <Typography sx={{ mt: 1 }}>
              Historical Water Quality Trends
            </Typography>

            <Typography sx={{ mt: 3 }}>
              {new Date().toLocaleDateString()}
            </Typography>

            <Chip
              sx={{ mt: 2 }}
              color="success"
              label={`Health Score : ${analysis.score}%`}
            />
          </Box>

          <Box textAlign="center">
            <Typography
              variant="h2"
              fontWeight="bold"
            >
              {analysis.score}%
            </Typography>

            <Typography>
              Pond Health
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Grid
        container
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="🌡 Avg Temp"
            value={`${average("temperature")} °C`}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="🧪 Avg pH"
            value={average("ph")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="💨 Avg DO"
            value={`${average("dissolvedOxygen")} mg/L`}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard
            title="❤️ Health"
            value={`${analysis.score}%`}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>

        <Grid item xs={12}>
          <ChartCard
            title="🌡 Temperature Trend"
            data={logs}
            dataKey="temperature"
          />
        </Grid>

        <Grid item xs={12}>
          <ChartCard
            title="🧪 pH Trend"
            data={logs}
            dataKey="ph"
          />
        </Grid>

        <Grid item xs={12}>
          <ChartCard
            title="💨 Dissolved Oxygen Trend"
            data={logs}
            dataKey="dissolvedOxygen"
          />
        </Grid>
                <Grid item xs={12}>
          <ChartCard
            title="☣ Ammonia Trend"
            data={logs}
            dataKey="ammonia"
          />
        </Grid>

        <Grid item xs={12}>
          <ChartCard
            title="🧫 Nitrite Trend"
            data={logs}
            dataKey="nitrite"
          />
        </Grid>

      </Grid>

      <Paper
        elevation={4}
        sx={{
          mt: 4,
          p: 4,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          📊 Statistics
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>

          <Grid item xs={12} md={6}>

            <Typography>
              <strong>Total Logs:</strong> {logs.length}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              <strong>Highest Temperature:</strong> {maximum("temperature")} °C
            </Typography>

            <Typography sx={{ mt: 1 }}>
              <strong>Lowest Temperature:</strong> {minimum("temperature")} °C
            </Typography>

            <Typography sx={{ mt: 1 }}>
              <strong>Highest pH:</strong> {maximum("ph")}
            </Typography>

          </Grid>

          <Grid item xs={12} md={6}>

            <Typography>
              <strong>Highest DO:</strong> {maximum("dissolvedOxygen")} mg/L
            </Typography>

            <Typography sx={{ mt: 1 }}>
              <strong>Highest Ammonia:</strong> {maximum("ammonia")} mg/L
            </Typography>

            <Typography sx={{ mt: 1 }}>
              <strong>Highest Nitrite:</strong> {maximum("nitrite")} mg/L
            </Typography>

            <Typography sx={{ mt: 1 }}>
              <strong>Latest Health Score:</strong> {analysis.score}%
            </Typography>

          </Grid>

        </Grid>

      </Paper>

      <Paper
        elevation={4}
        sx={{
          mt: 4,
          p: 4,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          🤖 Smart Insights
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Typography>
          Average temperature: {average("temperature")} °C
        </Typography>

        <Typography sx={{ mt: 1 }}>
          Average pH: {average("ph")}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          Average DO: {average("dissolvedOxygen")} mg/L
        </Typography>

        <Typography sx={{ mt: 2 }}>
          {analysis.score >= 90
            ? "Excellent water quality. Continue current management."
            : analysis.score >= 70
            ? "Water quality is good. Continue monitoring."
            : analysis.score >= 50
            ? "Water quality needs improvement."
            : "Immediate action is required."}
        </Typography>

      </Paper>

      <Box
        sx={{
          mt: 5,
          textAlign: "center",
        }}
      >
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
        >
          Back to Dashboard
        </Button>
      </Box>

    </Container>
  );
}

export default Analytics;