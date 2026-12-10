import React from 'react';
import ReactDOM from 'react-dom/client';
import { FocusStyleManager } from '@blueprintjs/core';
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/icons/lib/css/blueprint-icons.css';
import App from './App';
import './i18n';
import './index.css';

FocusStyleManager.onlyShowFocusOnTabs();

// Privacy-friendly Vercel Web Analytics + Speed Insights (free on Hobby).
// Production only: outside Vercel the injected /_vercel/* scripts 404
// (noisy console errors locally and in E2E), so guard on DEV.
if (!import.meta.env.DEV) {
  inject();
  injectSpeedInsights();
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
