import {
  Card,
  CardActions,
  CardContent,
  Button,
  Typography,
  CardHeader,
  Avatar,
  CardMedia,
  Divider,
  Grid,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function CardElement({ data }) {
  const { title, coverPhoto, author, slug } = data;

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }} sx={{ height: "100%" }}>
      <Card sx={{ boxShadow: "rgba(0,0,0,0.1) 0 4px 12px", borderRadius: 4 }}>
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
  );
}
