import { useQuery } from "@apollo/client/react";
import { useNavigate, useParams } from "react-router-dom";
import sanitizeHtml from "sanitize-html";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardHeader,
  Container,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import { toast } from "react-toastify";
import { ArrowBackIosRounded } from "@mui/icons-material";

import { GET_BLOG_BY_SLUG } from "../graphql/queries";
import Posts from "../components/Posts";
import Loading from "../components/Loading";
import CommentForm from "../components/CommentForm";
import Comments from "../components/Comments";

export default function BlogDetailsPage() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const { data, error, loading } = useQuery(GET_BLOG_BY_SLUG, {
    variables: { slug },
  });

  if (loading) return <Loading />;

  if (error) {
    toast.error("مشکلی در گرفتن اطلاعات پیش آمد");
    return;
  }

  const {
    title,
    coverPhoto: { url },
    content,
    author,
  } = data.post;

  return (
    <Container
      maxWidth="lg"
      sx={{ marginTop: 10, paddingLeft: 4, paddingRight: 4 }}
    >
      <Grid container>
        <Grid
          size={12}
          sx={{
            textAlign: "left",
            marginBottom: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography
            component="h2"
            variant="h4"
            color="primary"
            sx={{ fontWeight: 700, marginTop: 4 }}
          >
            {title}
          </Typography>
          <button
            onClick={() => navigate(-1)}
            style={{ border: "none", background: "none", cursor: "pointer" }}
          >
            <ArrowBackIosRounded />
          </button>
        </Grid>
        <Grid size={12}>
          <img src={url} alt={slug} width="100%" style={{ borderRadius: 15 }} />
        </Grid>
        <Grid size={12} sx={{ marginTop: 5 }}>
          <div
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(content.html) }}
          ></div>
        </Grid>
        <Grid size={12} sx={{ marginTop: 5, marginBottom: 3 }}>
          <Typography component="h3" variant="h4">
            نویسنده این مقاله
          </Typography>
        </Grid>
        <Grid size={12}>
          <Card
            sx={{ boxShadow: "rgba(0,0,0,0.1) 0 4px 12px", borderRadius: 4 }}
          >
            <CardHeader
              avatar={
                <Avatar
                  src={author.avatar.url}
                  sx={{ marginLeft: 3, width: 80, height: 80 }}
                />
              }
              title={
                <Box component="div">
                  <Typography
                    component="p"
                    variant="h5"
                    color="textPrimary"
                    sx={{ fontWeight: 700 }}
                  >
                    {author.name}
                  </Typography>
                  <Typography component="p" variant="p" color="textSecondary">
                    {author.field}
                  </Typography>
                </Box>
              }
            />
            <Divider variant="middle" sx={{ marginBottom: "10px" }} />
            <CardContent>
              <div
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(author.description.html),
                }}
              ></div>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={12} sx={{ marginTop: 5, marginBottom: 3 }}>
          <Typography component="h3" variant="h4">
            سایر مقالات {author.name}
          </Typography>
        </Grid>
        <Grid size={12}>
          <Posts posts={author.post} />
        </Grid>
      </Grid>
      <Grid size={12}>
        <CommentForm slug={slug} />
      </Grid>
      <Grid size={12}>
        <Comments slug={slug} />
      </Grid>
    </Container>
  );
}
