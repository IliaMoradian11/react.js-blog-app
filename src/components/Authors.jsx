import { Fragment } from "react";
import { Avatar, Divider, Grid, Typography } from "@mui/material";

import { Link } from "react-router-dom";

export default function Authors({ authors }) {
  return (
    <Grid
      container
      sx={{ boxShadow: "rgba(0,0,0,0.1) 0 4px 12px", borderRadius: 4 }}
    >
      {authors.map(({ id, name, avatar, slug }, index) => (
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
          {index !== authors.authors.length - 1 && (
            <Grid size={12}>
              <Divider variant="middle" />
            </Grid>
          )}
        </Fragment>
      ))}
    </Grid>
  );
}
