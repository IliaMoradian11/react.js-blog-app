import { useQuery } from "@apollo/client/react";
import {
  Card,
  CardActions,
  CardContent,
  Button,
  Typography,
  Grid,
  CardHeader,
  Avatar,
  CardMedia,
  Divider,
} from "@mui/material";

import { GET_POSTS } from "../graphql/queries";
import { Link } from "react-router-dom";

export default function Posts() {
  const { data, loading, error } = useQuery(GET_POSTS);

  if (loading) {
    return <p>Loading</p>;
  }

  if (error) {
    alert(error);
    return;
  }

  return (
    <Grid container spacing={2}>
      {data?.posts.map(({ id, title, coverPhoto, author, slug }) => (
        <Grid key={id} size={{ xs: 12, sm: 6, md: 4 }} sx={{ height: "100%" }}>
          <Card
            sx={{ boxShadow: "rgba(0,0,0,0.1) 0 4px 12px", borderRadius: 4 }}
          >
            <CardHeader
              avatar={<Avatar src={author.avatar.url} sx={{ marginLeft: 2 }} />}
              title={
                <Typography component="p" variant="p" color="textSecondary">
                  {author.name}
                </Typography>
              }
            />
            <CardMedia
              component="img"
              height={194}
              image={coverPhoto.url}
              alt={slug}
            />
            <CardContent>
              <Typography
                gutterBottom
                variant="h6"
                component="h3"
                color="textPrimary"
              >
                {title}
              </Typography>
            </CardContent>
            <Divider variant="middle" sx={{ margin: "10px" }} />
            <CardActions>
              <Link
                to={`/blogs/${slug}`}
                style={{ textDecoration: "none", width: "100%" }}
              >
                <Button variant="outlined" size="small" fullWidth>
                  مطالعه مقاله
                </Button>
              </Link>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
