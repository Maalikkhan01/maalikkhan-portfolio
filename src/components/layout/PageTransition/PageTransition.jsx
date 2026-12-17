import { useLocation } from "react-router-dom";

import "./PageTransition.css";

function PageTransition({ children }) {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="mk-page-transition">
      {children}
    </div>
  );
}

export default PageTransition;
