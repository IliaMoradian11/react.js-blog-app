import { Link } from "react-router-dom";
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
              <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
                پروژه وبلاگ با React.js
              </Link>
            </Typography>
            <Book />
          </Toolbar>
        </Container>
      </AppBar>
      {children}
      <footer>
        <Typography
          component="p"
          variant="p"
          color="primary"
          sx={{
            backgroundColor: "#f7f7f7",
            padding: "10px",
            textAlign: "center",
            marginTop: 10,
          }}
        >
          پروژه وبلاگ با GraphQL
        </Typography>
      </footer>
    </>
  );
}
