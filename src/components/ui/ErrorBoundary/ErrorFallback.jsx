import { useEffect, useRef } from "react";

import { AlertTriangle, RefreshCw, Home, ArrowUpRight } from "lucide-react";

import Button from "../Button/Button";

import { siteConfig } from "../../../config/site";

import "./ErrorFallback.css";

function ErrorFallback({ onRetry }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <main className="mk-error-page" aria-labelledby="mk-error-title">
      <div className="mk-error-grid" aria-hidden="true" />

      <div className="mk-error-container">
        <div className="mk-error-brand">
          maalik<span>.</span>
        </div>

        <div className="mk-error-card">
          <div className="mk-error-eyebrow">
            <span aria-hidden="true" />
            SYSTEM / UNEXPECTED ERROR
          </div>

          <div className="mk-error-icon">
            <AlertTriangle size={38} strokeWidth={1.5} aria-hidden="true" />
          </div>

          <h1 id="mk-error-title" ref={headingRef} tabIndex={-1}>
            Something went
            <span> wrong.</span>
          </h1>

          <p className="mk-error-description">
            An unexpected issue interrupted the application. You can try again
            or return to the homepage.
          </p>

          <div className="mk-error-actions">
            <Button onClick={onRetry} leftIcon={<RefreshCw size={18} />}>
              Try again
            </Button>

            <Button variant="secondary" href="/" leftIcon={<Home size={18} />}>
              Back to home
            </Button>
          </div>

          <div className="mk-error-divider" />

          <div className="mk-error-support">
            <p>Still experiencing an issue?</p>

            <a href={`mailto:${siteConfig.email}`}>
              Contact me
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mk-error-footer">
          <span>MAALIK / PORTFOLIO</span>
          <span>APPLICATION RECOVERY</span>
        </div>
      </div>
    </main>
  );
}

export default ErrorFallback;
