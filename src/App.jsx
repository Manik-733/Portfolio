import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./site/Home.jsx";
import PostReader from "./site/PostReader.jsx";

// Start each new page at the top, unless the link points at a section.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <Router>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Home notebook />} />
      <Route path="/blog/:slug" element={<PostReader />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </Router>
);

export default App;
