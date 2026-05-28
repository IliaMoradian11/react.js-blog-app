import { useQuery } from "@apollo/client/react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Grid,
} from "@mui/material";

import { GET_POSTS } from "../graphql/queries";

export default function Posts() {
  const { data, loading, error } = useQuery(GET_POSTS);

  console.log(data);

  if (loading) {
    return <p>Loading</p>;
  }

  if (error) {
    alert(error);
    return;
  }

  return (
    <Grid con>
      {data?.posts.map(({ id, title, coverPhoto }) => (
        <Card sx={{ maxWidth: 345 }} key={id}>
          <CardMedia
            sx={{ height: 140 }}
            image={coverPhoto.url}
            title={title}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="p">
              {title}
            </Typography>
          </CardContent>
          <CardActions>
            <Button variant="outlined" fullWidth>
              Share
            </Button>
          </CardActions>
        </Card>
      ))}
    </Grid>
  );
}
