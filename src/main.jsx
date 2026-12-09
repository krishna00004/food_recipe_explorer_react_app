import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import App from './App.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import './index.css';

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const root = ReactDOM.createRoot(document.getElementById('root'));

if (!publishableKey) {
  // Friendly setup screen instead of a blank page / crash.
  root.render(
    <div className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-bold">Clerk key missing</h1>
      <p className="mt-3">
        Copy <code>.env.example</code> to <code>.env</code>, set{' '}
        <code>VITE_CLERK_PUBLISHABLE_KEY</code> to your Clerk publishable key, then restart{' '}
        <code>npm run dev</code>.
      </p>
    </div>
  );
} else {
  root.render(
    <React.StrictMode>
      <ClerkProvider publishableKey={publishableKey} afterSignOutUrl="/">
        <BrowserRouter>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </BrowserRouter>
      </ClerkProvider>
    </React.StrictMode>
  );
}
