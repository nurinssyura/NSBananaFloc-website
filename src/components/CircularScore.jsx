import { Box, CircularProgress, Typography } from "@mui/material";

function CircularScore({ score }) {
  const getColor = () => {
    if (score >= 90) return "success";
    if (score >= 70) return "info";
    if (score >= 50) return "warning";
    return "error";
  };

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
      }}
    >
      <CircularProgress
        variant="determinate"
        value={100}
        size={170}
        thickness={4}
        color="inherit"
        sx={{
          color: "#E0E0E0",
          position: "absolute",
          left: 0,
        }}
      />

      <CircularProgress
        variant="determinate"
        value={score}
        size={170}
        thickness={4}
        color={getColor()}
      />

      <Box
        sx={{
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h3"
          fontWeight="bold"
        >
          {score}%
        </Typography>

        <Typography color="text.secondary">
          Health Score
        </Typography>
      </Box>
    </Box>
  );
}

export default CircularScore;