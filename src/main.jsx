import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './retino-vr.css';
import LandingPage from './LandingPage';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* All page styles are scoped under .retinovr-page (see retino-vr.css). */}
    <div className="retinovr-page">
      <LandingPage />
    </div>
  </StrictMode>,
);
