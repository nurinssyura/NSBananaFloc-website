import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Paper,
  Stack,
  Box,
  Chip,
  Divider,
} from "@mui/material";

import CalculateIcon from "@mui/icons-material/Calculate";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import ScienceIcon from "@mui/icons-material/Science";
import QueryStatsIcon from "@mui/icons-material/QueryStats";

import DashboardCard from "../components/DashboardCard";
import SummaryCard from "../components/SummaryCard";

import { calculateWaterQualityScore } from "../services/analyzer";

function Home() {
  const navigate = useNavigate();

  const [latestLog, setLatestLog] = useState(null);
  const [totalLogs, setTotalLogs] = useState(0);

  useEffect(() => {
    const logs =
      JSON.parse(localStorage.getItem("waterLogs")) || [];

    setTotalLogs(logs.length);

    if (logs.length > 0) {
      setLatestLog(logs[logs.length - 1]);
    }
  }, []);

  const analysis = latestLog
    ? calculateWaterQualityScore(latestLog)
    : null;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            fontWeight="bold"
          >
            🌊 BananaFloc Smart Guide
          </Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        sx={{ py: 4 }}
      >

        {/* HERO */}

        <Paper
          elevation={6}
          sx={{
            p: 5,
            borderRadius: 5,
            mb: 4,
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
            spacing={3}
          >
            <Box>

              <Typography
                variant="h3"
                fontWeight="bold"
              >
                🌊 BananaFloc Smart Guide
              </Typography>

              <Typography sx={{ mt: 1 }}>
                Smart Biofloc Monitoring System
              </Typography>

              <Typography sx={{ mt: 3 }}>
                {new Date().toLocaleDateString()}
              </Typography>

              {analysis && (
                <Chip
                  sx={{ mt: 2 }}
                  color="success"
                  label={`Water Health Score : ${analysis.score}%`}
                />
              )}

            </Box>

            <Box
              textAlign="center"
            >
              <Typography
                variant="h2"
                fontWeight="bold"
              >
                {analysis
                  ? `${analysis.score}%`
                  : "--"}
              </Typography>

              <Typography>
                Pond Health
              </Typography>
            </Box>

          </Stack>
        </Paper>

        {/* SUMMARY */}

        <Grid
          container
          spacing={2}
          sx={{ mb: 4 }}
        >

          <Grid
            item
            xs={12}
            sm={6}
            md={3}
          >
            <SummaryCard
              title="🌡 Temperature"
              value={
                latestLog
                  ? `${latestLog.temperature} °C`
                  : "--"
              }
            />
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={3}
          >
            <SummaryCard
              title="🧪 pH"
              value={
                latestLog
                  ? latestLog.ph
                  : "--"
              }
            />
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={3}
          >
            <SummaryCard
              title="💨 DO"
              value={
                latestLog
                  ? `${latestLog.dissolvedOxygen} mg/L`
                  : "--"
              }
            />
          </Grid>

          <Grid
            item
            xs={12}
            sm={6}
            md={3}
          >
            <SummaryCard
              title="❤️ Health"
              value={
                analysis
                  ? `${analysis.score}%`
                  : "--"
              }
            />
          </Grid>

        </Grid>
                {/* LATEST WATER STATUS */}

        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 4,
            mb: 4,
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
          >
            📋 Latest Water Status
          </Typography>

          <Divider sx={{ mb: 3 }} />

          {latestLog ? (
            <Stack spacing={2}>

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography>
                  🌡 Temperature
                </Typography>

                <Chip
                  label={analysis.temperature.status}
                  color={analysis.temperature.color}
                />
              </Stack>

              <Divider />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography>
                  🧪 pH
                </Typography>

                <Chip
                  label={analysis.ph.status}
                  color={analysis.ph.color}
                />
              </Stack>

              <Divider />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography>
                  💨 Dissolved Oxygen
                </Typography>

                <Chip
                  label={analysis.oxygen.status}
                  color={analysis.oxygen.color}
                />
              </Stack>

              <Divider />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography>
                  ⚠ Ammonia
                </Typography>

                <Chip
                  label={analysis.ammonia.status}
                  color={analysis.ammonia.color}
                />
              </Stack>

              <Divider />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography>
                  💧 Nitrite
                </Typography>

                <Chip
                  label={analysis.nitrite.status}
                  color={analysis.nitrite.color}
                />
              </Stack>

            </Stack>
          ) : (
            <Typography>
              No water quality data available.
            </Typography>
          )}
        </Paper>

        {/* QUICK ACCESS */}

        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          ⚡ Quick Access
        </Typography>

        <Grid
          container
          spacing={3}
        >

          <Grid
            item
            xs={12}
            md={6}
          >
            <DashboardCard
              title="💧 Water Quality"
              subtitle="Analyse pond condition"
              icon={
                <ScienceIcon
                  color="primary"
                  fontSize="large"
                />
              }
              onClick={() =>
                navigate("/waterquality")
              }
            />
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
          >
            <DashboardCard
              title="📝 Water Log"
              subtitle="Record daily water quality"
              icon={
                <WaterDropIcon
                  color="primary"
                  fontSize="large"
                />
              }
              onClick={() =>
                navigate("/waterlog")
              }
            />
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
          >
            <DashboardCard
              title="📊 Analytics"
              subtitle="View trends and charts"
              icon={
                <QueryStatsIcon
                  color="primary"
                  fontSize="large"
                />
              }
              onClick={() =>
                navigate("/analytics")
              }
            />
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
          >
            <DashboardCard
              title="🧮 Dosage Calculator"
              subtitle="Calculate BananaFloc dosage"
              icon={
                <CalculateIcon
                  color="primary"
                  fontSize="large"
                />
              }
              onClick={() =>
                navigate("/dosage")
              }
            />
          </Grid>          <Grid
            item
            xs={12}
            md={6}
          >
            <DashboardCard
              title="📖 Setup Guide"
              subtitle="Step-by-step BananaFloc guide"
              icon={
                <MenuBookIcon
                  color="primary"
                  fontSize="large"
                />
              }
              onClick={() => navigate("/guide")}
            />
          </Grid>

        </Grid>

        {/* POND SUMMARY */}

        <Paper
          elevation={4}
          sx={{
            mt: 5,
            p: 4,
            borderRadius: 4,
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
          >
            📈 Pond Summary
          </Typography>

          <Divider sx={{ mb: 3 }} />

          {latestLog ? (
            <Grid container spacing={3}>

              <Grid item xs={12} md={6}>
                <Typography>
                  <strong>Total Water Logs:</strong>{" "}
                  {totalLogs}
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  <strong>Latest Temperature:</strong>{" "}
                  {latestLog.temperature} °C
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  <strong>Latest pH:</strong>{" "}
                  {latestLog.ph}
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography>
                  <strong>Dissolved Oxygen:</strong>{" "}
                  {latestLog.dissolvedOxygen} mg/L
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  <strong>Health Score:</strong>{" "}
                  {analysis?.score ?? "--"}%
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  <strong>System Status:</strong>{" "}
                  {analysis?.score >= 90
                    ? "Excellent"
                    : analysis?.score >= 70
                    ? "Good"
                    : analysis?.score >= 50
                    ? "Warning"
                    : "Critical"}
                </Typography>
              </Grid>

            </Grid>
          ) : (
            <Typography>
              No pond data available yet. Add your first
              water log to begin monitoring.
            </Typography>
          )}
        </Paper>

      </Container>
    </>
  );
}

export default Home;