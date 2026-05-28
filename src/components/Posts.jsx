import { Grid } from "@mui/material";
import { Link } from "react-router-dom";

import CardElement from "./CardElement";

export default function Posts({ posts }) {
  return (
    <Grid container spacing={4}>
      {posts.map((post) => (
        <CardElement key={post.id} data={post} />
      ))}
    </Grid>
  );
}
