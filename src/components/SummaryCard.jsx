import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

function SummaryCard({ title, value, color = "text.primary" }) {
  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent>
        <Typography
          variant="body2"
          color="text.secondary"
          gutterBottom
        >
          {title}
        </Typography>

        <Typography
          variant="h5"
          fontWeight="bold"
          color={color}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default SummaryCard;