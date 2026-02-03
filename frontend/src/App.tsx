import { useState, useEffect } from 'react';
import { ProductsPage } from './pages/ProductsPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { useAuth } from './context/AuthContext';
import './App.css';

function AppContent() {
  const { isAuthenticated, username, logout, authChecked } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'signup'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#signup' ? 'signup' : 'login'
  );

  useEffect(() => {
    const onHashChange = () => {
      setAuthView(window.location.hash === '#signup' ? 'signup' : 'login');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (!authChecked) {
    return (
      <div className="auth-loading">
        <p>Checking authentication…</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="app">
        <header className="app-header">
          <span className="app-user">Signed in as {username}</span>
          <button type="button" className="btn-logout" onClick={logout} aria-label="Log out">
            Log out
          </button>
        </header>
        <ProductsPage />
      </div>
    );
  }

  return authView === 'signup' ? <SignupPage /> : <LoginPage />;
}

export default function App() {
  return <AppContent />;
}
