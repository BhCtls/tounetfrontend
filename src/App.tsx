import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { AboutMePage } from './pages/AboutMePage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { LicensePage } from './pages/LicensePage';
import { SponsorPage } from './pages/SponsorPage';
import FreedomConstPage from './pages/FreedomConstPage';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<AboutMePage />} />
          <Route path="/about" element={<AboutMePage />} />
          <Route path="/desktop" element={<HomePage />} />
          <Route path="/sponsor" element={<SponsorPage />} />
          <Route path="/freedom-const" element={<FreedomConstPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/license" element={<LicensePage />} />
          {/* 旧的登录/面板/启动器地址统一回主页 */}
          <Route path="*" element={<Navigate to="/desktop" replace />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
