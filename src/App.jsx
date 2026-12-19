import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Topbar from './components/Topbar';
import AnalyticsPage from './pages/AnalyticsPage';
import HrAdminPage from './pages/HrAdminPage';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <div className="min-h-dvh overflow-x-clip bg-bg text-ink">
            <Topbar />
            <Routes>
              <Route path="/" element={<AnalyticsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/hr-admin" element={<HrAdminPage />} />
              <Route path="*" element={<Navigate to="/analytics" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
