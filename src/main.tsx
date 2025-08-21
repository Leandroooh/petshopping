import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import { router } from './App.tsx';
import { CartProvider } from './contexts/cartContext.tsx';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <CartProvider>
        <RouterProvider router={router} />
        <Toaster />
      </CartProvider>
    </StrictMode>
  );
}
