import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AlumniConnect from './pages/AlumniConnect/page/AlumniConnect';
import './pages/AlumniConnect/alumni.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AlumniConnect />
  </StrictMode>,
);
