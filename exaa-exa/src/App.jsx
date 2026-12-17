import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ConfirmProvider } from './components/ui/ConfirmDialog';
import Toaster from './components/ui/Toaster';

// Public pages — loaded eagerly so the home page paints immediately
import UniSyncLanding from './pages/UniSyncLanding/UniSyncLanding';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage/PrivacyPolicyPage';

// Everything else is code-split and fetched only when visited
const LandingPage = lazy(() => import('./pages/LandingPage/LandingPage'));
const SubjectsPage = lazy(() => import('./pages/SubjectsPage/SubjectsPage'));
const SubjectDetailPage = lazy(() => import('./pages/SubjectDetailPage/SubjectDetailPage'));
const PdfViewerPage = lazy(() => import('./pages/PdfViewerPage/PdfViewerPage'));
const ImpQuestionsViewer = lazy(() => import('./pages/ImpQuestionsViewer/ImpQuestionsViewer'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage/NotFoundPage'));
const LoginPage = lazy(() => import('./pages/LoginPage/LoginPage'));
const AuthorLoginPage = lazy(() => import('./pages/AuthorLoginPage/AuthorLoginPage'));

// Admin pages
const AdminDashboard = lazy(() => import('./Admin/AdminDashboard'));
const AddSyllabus = lazy(() => import('./Admin/AddSyllabus'));
const AdminCheatsheets = lazy(() => import('./Admin/AdminCheatsheets'));
const AdminCheatsheetEditor = lazy(() => import('./Admin/AdminCheatsheetEditor'));
const ManageExamites = lazy(() => import('./Admin/ManageExamites'));

// Author pages
const AuthorDashboard = lazy(() => import('./Admin/AuthorDashboard'));

import './App.css';

/**
 * AppRoutes — Renders routes based on auth state.
 * - Not logged in → Login / Author login / Student pages
 * - Admin → Admin routes (with Examites management)
 * - Author → Author routes (same as admin minus Examites)
 * - Student → Student routes
 */
function AppRoutes() {
  const { isAdmin, isAuthor, isLoggedIn } = useAuth();

  // Admin & Author routing
  if (isLoggedIn && (isAdmin || isAuthor)) {
    return (
      <div className="app-container">
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <AuthorDashboard />} />
          <Route path="/admin/add-syllabus" element={<AddSyllabus />} />
          <Route path="/admin/cheatsheets" element={<AdminCheatsheets />} />
          <Route path="/admin/cheatsheet-editor" element={<AdminCheatsheetEditor />} />
          {isAdmin && <Route path="/admin/examites" element={<ManageExamites />} />}
          <Route path="/privacypolicy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
        </Suspense>
      </div>
    );
  }

  // Student routing (Default)
  return (
    <div className="app-container relative overflow-x-hidden">
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<UniSyncLanding />} />
        <Route path="/privacypolicy" element={<PrivacyPolicyPage />} />
        <Route path="/provacypolicy" element={<Navigate to="/privacypolicy" replace />} />
        <Route path="/privacy-policy" element={<Navigate to="/privacypolicy" replace />} />
        <Route path="/examsync" element={<LandingPage />} />
        <Route path="/student" element={<SubjectsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/author" element={<AuthorLoginPage />} />
        <Route path="/subject/:subjectId" element={<SubjectDetailPage />} />
        <Route path="/subject/:subjectId/unit/:unitId" element={<SubjectDetailPage />} />
        <Route path="/subject/:subjectId/notes/view" element={<PdfViewerPage />} />
        <Route path="/subject/:subjectId/imp-questions" element={<ImpQuestionsViewer />} />
        <Route path="/admin/*" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ConfirmProvider>
          <AppRoutes />
          <Toaster />
        </ConfirmProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
