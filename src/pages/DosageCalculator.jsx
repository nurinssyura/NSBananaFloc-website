import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { calculateDosage } from "../services/calculator";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  MenuItem,
} from "@mui/material";

function DosageCalculator() {
  const navigate = useNavigate();

  const [species, setSpecies] = useState("Tilapia");
  const [volume, setVolume] = useState("");
  const [feed, setFeed] = useState("");
  const [protein, setProtein] = useState(30);

  const [result, setResult] = useState(null);

  const calculate = () => {
    const pond = Number(volume);
    const dailyFeed = Number(feed);
    const feedProtein = Number(protein);

    if (!pond || !dailyFeed || !feedProtein) {
      alert("Please complete all fields.");
      return;
    }

    const dosage = calculateDosage(pond, dailyFeed);

    setResult({
      species,
      volume: pond,
      feed: dailyFeed,
      protein: feedProtein,
      carbon: dosage.carbon,
      probiotic: dosage.probiotic,
    });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          🧮 BananaFloc Calculator
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Calculate BananaFloc Carbon & Probiotic Dosage
        </Typography>

        <Stack spacing={3}>

          <TextField
            select
            label="Fish Species"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            fullWidth
          >
            <MenuItem value="Tilapia">Tilapia</MenuItem>
            <MenuItem value="Shrimp">Shrimp</MenuItem>
            <MenuItem value="Catfish">Catfish</MenuItem>
          </TextField>

          <TextField
            label="Pond Volume (Litres)"
            type="number"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            fullWidth
          />

          <TextField
            label="Daily Feed (kg/day)"
            type="number"
            value={feed}
            onChange={(e) => setFeed(e.target.value)}
            fullWidth
          />

          <TextField
            label="Feed Protein (%)"
            type="number"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            fullWidth
          />

          <Button
            variant="contained"
            color="success"
            size="large"
            onClick={calculate}
          >
            Calculate
          </Button>

          {result && (
            <Alert severity="success">

              <Typography
                variant="h6"
                fontWeight="bold"
                gutterBottom
              >
                Recommendation
              </Typography>

              <Typography>
                <strong>Fish Species:</strong> {result.species}
              </Typography>

              <Typography>
                <strong>Pond Volume:</strong> {result.volume} L
              </Typography>

              <Typography>
                <strong>Daily Feed:</strong> {result.feed} kg/day
              </Typography>

              <Typography>
                <strong>Feed Protein:</strong> {result.protein}%
              </Typography>

              <Typography sx={{ mt: 2 }}>
                🌿 <strong>BananaFloc Carbon:</strong>{" "}
                {result.carbon} kg/day
              </Typography>

              <Typography>
                🦠 <strong>Probiotic:</strong>{" "}
                {result.probiotic} L/day
              </Typography>

            </Alert>
          )}

          <Button
            variant="outlined"
            onClick={() => navigate("/")}
          >
            ← Back to Dashboard
          </Button>

        </Stack>
      </Paper>
    </Container>
  );
}

export default DosageCalculator;