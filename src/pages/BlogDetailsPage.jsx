import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";
import sanitizeHtml from "sanitize-html";
import {
  Avatar,
  Card,
  CardContent,
  CardHeader,
  Container,
  Divider,
  Grid,
  Typography,
} from "@mui/material";

import { GET_BLOG_BY_SLUG } from "../graphql/queries";
import Posts from "../components/Posts";

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const { data, error, loading } = useQuery(GET_BLOG_BY_SLUG, {
    variables: { slug },
  });

  if (loading) return <div>Loading...</div>;

  if (error) {
    alert(error);
    return;
  }

  const {
    id,
    title,
    slug,
    coverPhoto: { url },
    description,
    author,
  } = data.post;

  return (
    <Container maxWidth="lg" sx={{ marginTop: 10 }}>
      <Grid container>
        <Grid
          size={12}
          sx={{
            display: "flex",
            alignItems: "start",
            flexDirection: "column",
          }}
        >
          <img src={url} alt={slug} style={{ width: "100%" }} />
          <Typography
            component="h2"
            variant="h4"
            sx={{ fontWeight: 700, marginTop: 4 }}
          >
            {title}
          </Typography>
        </Grid>
        <Grid size={12} sx={{ marginTop: 5 }}>
          <div
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(description.html) }}
          ></div>
        </Grid>
        <Grid size={12}>
          <Typography component="h3" variant="h5">
            نویسنده این مقاله
          </Typography>
        </Grid>
        <Grid size={12}>
          <Card
            sx={{ boxShadow: "rgba(0,0,0,0.1) 0 4px 12px", borderRadius: 4 }}
          >
            <CardHeader
              avatar={<Avatar src={author.avatar.url} sx={{ marginLeft: 2 }} />}
              title={
                <Typography component="p" variant="p" color="textPrimary">
                  {author.name}
                </Typography>
              }
            />
            <Divider variant="middle" sx={{ margin: "10px" }} />
            <Typography component="p" variant="p" color="textSecondary">
              {author.field}
            </Typography>
            <CardContent>
              <Typography
                gutterBottom
                variant="h6"
                component="p"
                color="textPrimary"
              >
                {author.description.text}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={12}>
          <Posts posts={author.post} />
        </Grid>
      </Grid>
    </Container>
  );
}
