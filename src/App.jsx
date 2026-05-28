import { Route, Routes } from "react-router-dom";

import Layout from "./layout/Layout";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/example" element={<p>Example</p>} />
        <Route path="*" element={<h1>Not found</h1>} />
      </Routes>
    </Layout>
  );
}

export default App;
