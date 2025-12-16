// src/main.jsx

import { StrictMode } from 'react';
import { toaster, ToasterProvider } from './components/common/toaster';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import App from '@/App.jsx';

import '@/styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToasterProvider>
        <App />
      </ToasterProvider>
    </BrowserRouter>
  </StrictMode>,
);
