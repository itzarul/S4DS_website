import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClashOfPrompts } from './pages/ClashOfPrompts/ClashOfPrompts';
import './pages/ClashOfPrompts/arena.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClashOfPrompts />
  </StrictMode>,
);
