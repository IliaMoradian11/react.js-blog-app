import { Container, Grid, Typography } from "@mui/material";

import Authors from "../components/Authors";
import Posts from "../components/Posts";

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ marginTop: 4 }}>
      <Grid container spacing={2} sx={{ padding: 4 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Typography
            component="h3"
            variant="h5"
            sx={{ marginBottom: 3, fontWeight: 700 }}
          >
            نویسنده ها
          </Typography>
          <Authors />
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>
          <Typography
            component="h3"
            variant="h5"
            sx={{ marginBottom: 3, fontWeight: 700 }}
          >
            مقالات
          </Typography>
          <Posts />
        </Grid>
      </Grid>
    </Container>
  );
}
