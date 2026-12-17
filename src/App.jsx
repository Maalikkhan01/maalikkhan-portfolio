import { Routes, Route } from "react-router-dom";

import PageLayout from "./components/layout/PageLayout/PageLayout";
import ScrollManager from "./components/layout/ScrollManager/ScrollManager";
import PageTransition from "./components/layout/PageTransition/PageTransition";

import HomePage from "./pages/Home/HomePage";
import ProjectsPage from "./pages/Projects/ProjectsPage";
import ProjectDetailsPage from "./pages/ProjectDetails/ProjectDetailsPage";
import AboutPage from "./pages/About/AboutPage";
import NotFoundPage from "./pages/NotFound/NotFoundPage";

function App() {
  return (
    <>
      <ScrollManager />

      <PageLayout>
        <PageTransition>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/projects" element={<ProjectsPage />} />

            <Route path="/projects/:slug" element={<ProjectDetailsPage />} />

            <Route path="/about" element={<AboutPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageTransition>
      </PageLayout>
    </>
  );
}

export default App;
