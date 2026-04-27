import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Zap } from 'lucide-react';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Legal from './pages/Legal';
import DynamicPage from './pages/DynamicPage';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/ui/CustomCursor';
import UrgencyBar from './components/layout/UrgencyBar';
import NotificationPopup from './components/ui/NotificationPopup';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

function AppContent() {
  const { settings } = useTheme();

  useEffect(() => {
    document.title = settings.seoTitle || settings.siteName;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', settings.seoDescription || settings.tagline);
    }
    
    // Add keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', settings.seoKeywords || '');
  }, [settings]);

  return (
    <Router>
      <div className="relative min-h-screen">
        <CustomCursor />
        <NotificationPopup />
        <div className="grid-pattern" />
        <div className="atmosphere" />
        
        <UrgencyBar />
        <Navbar />
        
        <main>
          <Suspense fallback={<div className="flex items-center justify-center h-[100vh]"><Zap className="animate-pulse text-blue-500 w-12 h-12" /></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin/*" element={<Admin />} />
              <Route path="/legal/:type" element={<Legal />} />
              <Route path="/p/:slug" element={<DynamicPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;

