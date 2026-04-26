import { useState } from 'react';
import { ToastProvider } from './context/ToastContext';
import { AppProvider, useAppStore } from './context/AppContext';
import PublicPage from './pages/PublicPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

export type PageView = 'public' | 'login' | 'admin';

function AppContent() {
  const { isLoading } = useAppStore();
  const [currentPage, setCurrentPage] = useState<PageView>('public');
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);

  const handleNavigate = (page: PageView) => {
    if (page === 'public') {
      setIsAdminUnlocked(false);
    }
    setCurrentPage(page);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)] text-[var(--color-gold)] font-serif text-2xl animate-pulse">
        Chargement...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-main)] font-sans">
      {currentPage === 'public' && (
        <PublicPage 
          onNavigate={handleNavigate} 
          isAdminUnlocked={isAdminUnlocked}
          onUnlockAdmin={() => setIsAdminUnlocked(true)}
        />
      )}
      {currentPage === 'login' && (
        <LoginPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'admin' && (
        <AdminPage onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AppProvider>
  );
}
