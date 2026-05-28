import { Container, Grid, Typography } from "@mui/material";

import Authors from "../components/Authors";
import Posts from "../components/Posts";

export default function HomePage() {
  return (
    <Container maxWidth="lg" mt={4}>
      <Grid container spacing={2} padding={3}>
        <Grid item xs={12} md={3}>
          <Typography component="h3" variant="h5" mb={3} fontWeight={700}>
            نویسنده ها
          </Typography>
          <Authors />
        </Grid>
        <Grid item xs={12} md={9}>
          <Typography component="h3" variant="h5" mb={3} fontWeight={700}>
            مقالات
          </Typography>
          <Posts />
        </Grid>
      </Grid>
    </Container>
  );
}
