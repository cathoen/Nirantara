import { BrowserRouter, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AppRouter } from './router';
import { PrimeReactProvider } from 'primereact/api';
import { Toaster } from 'react-hot-toast';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PrimeReactProvider>
        <ScrollToTop />
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <AppRouter />
      </PrimeReactProvider>
    </BrowserRouter>
  );
}

export default App;
