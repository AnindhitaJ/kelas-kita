import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { Navbar } from './components/ui/Navbar';
import { LandingPage } from './pages/LandingPage';
import { IdentityPage } from './pages/IdentityPage';
import { CatalogPage } from './pages/CatalogPage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { ClassroomPage } from './pages/ClassroomPage';
import { LearningPage } from './pages/LearningPage';
import { ResultPage } from './pages/ResultPage';

function AppShell() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  const isImmersivePlayer =
    location.pathname.endsWith('/kelas') ||
    location.pathname.startsWith('/kelas/') ||
    location.pathname.endsWith('/belajar') ||
    location.pathname.endsWith('/putar');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5FF]">
      {!isImmersivePlayer && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/identitas" element={<IdentityPage />} />
          <Route path="/mulai" element={<Navigate to="/identitas" replace />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="/materi/:lessonId" element={<LessonDetailPage />} />
          <Route path="/materi/:lessonId/kelas" element={<ClassroomPage />} />
          <Route path="/kelas/:lessonId" element={<ClassroomPage />} />
          <Route path="/materi/:lessonId/belajar" element={<LearningPage />} />
          <Route path="/materi/:lessonId/putar" element={<LearningPage />} />
          <Route path="/materi/:lessonId/hasil" element={<ResultPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
