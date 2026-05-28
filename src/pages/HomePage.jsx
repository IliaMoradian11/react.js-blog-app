import { useQuery } from "@apollo/client/react";
import { Container, Grid, Typography } from "@mui/material";

import { GET_POSTS } from "../graphql/queries";
import Authors from "../components/Authors";
import Posts from "../components/Posts";

export default function HomePage() {
  const { data, loading, error } = useQuery(GET_POSTS);

  if (loading) {
    return <p>Loading</p>;
  }

  if (error) {
    alert(error);
    return;
  }

  return (
    <Container maxWidth="lg" sx={{ marginTop: 4 }}>
      <Grid container spacing={4} sx={{ padding: 4 }}>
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
          <Posts posts={data.posts} />
        </Grid>
      </Grid>
    </Container>
  );
}
