import { useQuery } from "@apollo/client/react";
import { Avatar, Box, Grid, Typography } from "@mui/material";

import { GET_COMMENTS } from "../graphql/queries";

export default function Comments({ slug }) {
  const { loading, data } = useQuery(GET_COMMENTS, { variables: { slug } });

  if (loading) return;

  return (
    <Grid
      container
      sx={{
        boxShadow: "rgba(0,0,0,0.1) 0 4px 12px",
        borderRadius: 4,
        py: 1,
        mt: 8,
      }}
    >
      <Grid size={12} sx={{ m: 2 }}>
        <Typography
          component="p"
          variant="h6"
          color="primary"
          sx={{ fontWeight: 700 }}
        >
          کامنت ها
        </Typography>
      </Grid>
      {data?.comments.length ? (
        data.comments.map((comment) => (
          <Grid
            size={12}
            key={comment.id}
            sx={{ m: 2, p: 2, border: "1px silver solid", borderRadius: 1 }}
          >
            <Box
              component="div"
              sx={{ display: "flex", alignItems: "center", mb: 3 }}
            >
              <Avatar>{comment.name[0]}</Avatar>
              <Typography
                component="span"
                variant="p"
                sx={{ fontWeight: 700, mr: 1 }}
              >
                {comment.name}
              </Typography>
            </Box>
            <Typography component="p" variant="p" sx={{ textAlign: "right" }}>
              {comment.text}
            </Typography>
          </Grid>
        ))
      ) : (
        <Grid size={12}>
          <Typography
            component="p"
            variant="h5"
            sx={{ textAlign: "center", marginBottom: 2 }}
          >
            هیچ کامنتی ثبت نشده است
          </Typography>
        </Grid>
      )}
    </Grid>
  );
}
