import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Zephyr from './pages/Zephyr/page/Zephyr';
import './pages/Zephyr/zephyr.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Zephyr />
  </StrictMode>,
);
