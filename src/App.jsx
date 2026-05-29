import { Route, Routes } from "react-router-dom";

import Layout from "./layout/Layout";
import HomePage from "./pages/HomePage";
import AuthorDetailsPage from "./pages/AuthorDetailsPage";
import BlogDetailsPage from "./pages/BlogDetailsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/authors/:slug" element={<AuthorDetailsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailsPage />} />
        <Route path="*" element={<h1>Not found</h1>} />
      </Routes>
    </Layout>
  );
}

export default App;
