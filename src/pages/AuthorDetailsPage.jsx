import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";
import sanitizeHtml from "sanitize-html";
import { Avatar, Container, Grid, Typography } from "@mui/material";
import { toast } from "react-toastify";

import { GET_AUTHOR_BY_SLUG } from "../graphql/queries";
import Posts from "../components/Posts";
import Loading from "../components/Loading";

export default function AuthorDetailsPage() {
  const { slug } = useParams();
  const { data, error, loading } = useQuery(GET_AUTHOR_BY_SLUG, {
    variables: { slug },
  });

  if (loading) return <Loading />;

  if (error) {
    toast.error("مشکلی در گرفتن اطلاعات پیش آمد");
    return;
  }

  const {
    name,
    avatar: { url },
    description,
    field,
    post,
  } = data.author;

  return (
    <Container maxWidth="lg" sx={{ marginTop: 10 }}>
      <Grid container>
        <Grid
          size={12}
          sx={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <Avatar src={url} alt={slug} sx={{ width: 250, height: 250 }} />
          <Typography
            component="h3"
            variant="h5"
            sx={{ fontWeight: 700, marginTop: 4 }}
          >
            {name}
          </Typography>
          <Typography
            component="p"
            variant="h5"
            color="textSecondary"
            sx={{ marginTop: 2 }}
          >
            {field}
          </Typography>
        </Grid>
        <Grid size={12} sx={{ marginTop: 5 }}>
          <div
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(description.html) }}
          ></div>
        </Grid>
        <Grid size={12} sx={{ marginTop: 5, marginBottom: 3 }}>
          <Typography component="h3" variant="h5" sx={{ fontWeight: 700 }}>
            مقالات {name}
          </Typography>
        </Grid>
        <Grid size={12}>
          <Posts posts={post} />
        </Grid>
      </Grid>
    </Container>
  );
}
