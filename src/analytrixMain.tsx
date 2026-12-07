import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AnalytrixApp from './pages/Analytrix/components/AnalytrixApp';
import './pages/Analytrix/analytrix.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AnalytrixApp />
  </StrictMode>,
);
