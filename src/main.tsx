import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initI18n } from './lib/i18n';

const rootElement = document.getElementById('root')!;

initI18n().then(() => {
  // Remove static SEO fallback node right before React mounts
  const staticContent = document.getElementById('static-content');
  if (staticContent) {
    staticContent.remove();
  }
  document.documentElement.classList.remove('js-loading');

  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );

  // Notify deferred third-party analytics/ads loader only after first paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event('devtoolz:mounted'));
    });
  });
});
