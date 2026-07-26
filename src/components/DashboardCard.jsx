import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

export default function DashboardCard({
  title,
  subtitle,
  icon,
  onClick,
}) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        transition: "0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      <CardActionArea onClick={onClick}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={2}>
            {icon}

            <Box>
              <Typography variant="h6" fontWeight={600}>
                {title}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {subtitle}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}