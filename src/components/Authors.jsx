import { Fragment } from "react";
import { useQuery } from "@apollo/client/react";
import { Avatar, Divider, Grid, Typography } from "@mui/material";

import { GET_AUTHORS } from "../graphql/queries";
import { Link } from "react-router-dom";

export default function Authors() {
  const { data, loading, error } = useQuery(GET_AUTHORS);

  if (loading) {
    return <p>Loading</p>;
  }

  if (error) {
    alert(error);
    return;
  }

  return (
    <Grid
      container
      sx={{ boxShadow: "rgba(0,0,0,0.1) 0 4px 12px", borderRadius: 4 }}
    >
      {data?.authors.map(({ id, name, avatar, slug }, index) => (
        <Fragment key={id}>
          <Grid size={12} sx={{ padding: 2 }}>
            <Link
              to={`/authors/${slug}`}
              style={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <Avatar src={avatar.url} sx={{ marginLeft: 2 }} />
              <Typography component="p" variant="p" color="textSecondary">
                {name}
              </Typography>
            </Link>
          </Grid>
          {index !== data.authors.length - 1 && (
            <Grid size={12}>
              <Divider variant="middle" />
            </Grid>
          )}
        </Fragment>
      ))}
    </Grid>
  );
}
