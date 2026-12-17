import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import "./PageLayout.css";

function PageLayout({ children }) {
  return (
    <div className="site-layout">
      <a href="#main-content" className="site-skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="site-main" tabIndex={-1}>
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default PageLayout;
