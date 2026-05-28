import { AppBar, Container, Toolbar, Typography } from "@mui/material";
import { Book } from "@mui/icons-material";

export default function Layout({ children }) {
  return (
    <>
      <AppBar position="sticky">
        <Container maxWidth="lg">
          <Toolbar>
            <Typography
              component="h2"
              variant="h5"
              sx={{ flex: 1, fontWeight: "bold" }}
            >
              پروژه وبلاگ با React.js
            </Typography>
            <Book />
          </Toolbar>
        </Container>
      </AppBar>
      {children}
      <footer>
        <Typography component="p">پروژه وبلاگ بوتو استارت</Typography>
      </footer>
    </>
  );
}
