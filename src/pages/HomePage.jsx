import { useQuery } from "@apollo/client/react";
import { Container, Grid, Typography } from "@mui/material";
import { toast } from "react-toastify";

import { GET_POSTS } from "../graphql/queries";
import { GET_AUTHORS } from "../graphql/queries";
import Authors from "../components/Authors";
import Posts from "../components/Posts";
import Loading from "../components/Loading";

export default function HomePage() {
  const {
    data: posts,
    loading: postsLoading,
    error: postsError,
  } = useQuery(GET_POSTS);
  const {
    data: authors,
    loading: authorsLoading,
    error: authorsError,
  } = useQuery(GET_AUTHORS);

  if (postsLoading || authorsLoading) return <Loading />;

  if (postsError || authorsError) {
    toast.error("مشکلی در گرفتن اطلاعات پیش آمد");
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
          {authors ? (
            <Authors authors={authors.authors} />
          ) : (
            <Typography
              component="p"
              variant="p"
              sx={{
                boxShadow: "rgba(0,0,0,0.1) 0 4px 12px",
                borderRadius: 4,
                padding: 2,
                textAlign: "center",
              }}
            >
              هیچ نویسنده ای یافت نشد
            </Typography>
          )}
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>
          <Typography
            component="h3"
            variant="h5"
            sx={{ marginBottom: 3, fontWeight: 700 }}
          >
            مقالات
          </Typography>
          {posts ? (
            <Posts posts={posts.posts} />
          ) : (
            <Typography
              component="p"
              variant="p"
              sx={{ marginTop: 10, textAlign: "center", fontSize: "2rem" }}
            >
              هیچ مقاله ای یافت نشد
            </Typography>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
