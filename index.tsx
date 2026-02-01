import React from 'react';
import { createRoot } from 'react-dom/client';
import RevOpsDash from './RevOpsDash';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <RevOpsDash />
  </React.StrictMode>
);