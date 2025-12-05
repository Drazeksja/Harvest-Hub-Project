import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Providers & Contexts
import { AuthProvider } from './contexts/AuthContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { ToastProvider } from './contexts/ToastContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Utils
import { seedDatabase } from './utils/seedData';

// Layout Components
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import LoadingIndicator from './components/common/LoadingIndicator';

// Lazy Load Pages
const SplashScreen = lazy(() => import('./pages/SplashScreen'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ObatPage = lazy(() => import('./pages/ObatPage'));
const AlatPage = lazy(() => import('./pages/AlatPage'));
const PenyakitPage = lazy(() => import('./pages/PenyakitPage'));
const ObatDetailPage = lazy(() => import('./pages/ObatDetailPage'));
const AlatDetailPage = lazy(() => import('./pages/AlatDetailPage'));
const PenyakitDetailPage = lazy(() => import('./pages/PenyakitDetailPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Splash screen timer
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    // Online/Offline detection
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Seed database if empty
    seedDatabase();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (showSplash) {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white"><LoadingIndicator /></div>}>
        <SplashScreen />
      </Suspense>
    );
  }

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <AuthProvider>
          <FavoritesProvider>
            <ToastProvider>
              <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
                {/* Offline Indicator */}
                {!isOnline && (
                  <div className="bg-red-500 text-white text-center py-2 text-sm font-medium">
                    🔴 Mode Offline - Data mungkin tidak terupdate
                  </div>
                )}

                {/* Desktop Navbar */}
                <div className="hidden md:block">
                  <DesktopNavbar />
                </div>

                {/* Main Content */}
                <main className="pb-20 md:pb-6">
                  <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><LoadingIndicator /></div>}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/obat" element={<ObatPage />} />
                      <Route path="/obat/:id" element={<ObatDetailPage />} />
                      <Route path="/alat" element={<AlatPage />} />
                      <Route path="/alat/:id" element={<AlatDetailPage />} />
                      <Route path="/penyakit" element={<PenyakitPage />} />
                      <Route path="/penyakit/:id" element={<PenyakitDetailPage />} />
                      <Route path="/favorites" element={<FavoritesPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Suspense>
                </main>

                {/* Mobile Bottom Navigation */}
                <div className="md:hidden">
                  <MobileNavbar />
                </div>
              </div>
            </ToastProvider>
          </FavoritesProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;