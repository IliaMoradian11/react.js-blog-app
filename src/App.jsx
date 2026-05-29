import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Layout from "./layout/Layout";
import HomePage from "./pages/HomePage";
import AuthorDetailsPage from "./pages/AuthorDetailsPage";
import BlogDetailsPage from "./pages/BlogDetailsPage";
import ScrollToTop from "./components/ScrollToTop";

import "react-toastify/ReactToastify.css";

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/authors/:slug" element={<AuthorDetailsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailsPage />} />
        <Route path="*" element={<h1>Not found</h1>} />
      </Routes>
      <ToastContainer />
    </Layout>
  );
}

export default App;
