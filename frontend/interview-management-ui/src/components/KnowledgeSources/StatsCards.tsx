import { Card, CardContent, Grid, Typography } from "@mui/material";

interface Spreadsheet {
  id: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
  status: string;
}

interface StatsCardsProps {
  data: Spreadsheet[];
}

function StatsCards({ data }: StatsCardsProps) {
  const stats = [
    {
      title: "Total Sources",
      value: data.length,
    },
    {
      title: "Indexed Sources",
      value: data.filter(
        (item) => item.status === "Completed"
      ).length,
    },
    {
      title: "Processing",
      value: data.filter(
        (item) => item.status === "Processing"
      ).length,
    },
    {
      title: "Failed",
      value: data.filter(
        (item) => item.status === "Failed"
      ).length,
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {stats.map((item) => (
        <Grid
          size={{ xs: 12, sm: 6, md: 3 }}
          key={item.title}
        >
          <Card
            elevation={1}
            sx={{
              borderRadius: 3,
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <CardContent>
              <Typography
                sx={{
                  color: "#6B7280",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  fontSize: 34,
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {item.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default StatsCards;