import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import NewPatient from './pages/NewPatient';
import LiveAnalysis from './pages/LiveAnalysis';
import VisualCoverage from './pages/VisualCoverage';
import ProcedureReport from './pages/ProcedureReport';
import { ThemeProvider } from './contexts/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/new-patient" element={<NewPatient />} />
          <Route path="/live-analysis" element={<LiveAnalysis />} />
          <Route path="/visual-coverage" element={<VisualCoverage />} />
          <Route path="/report" element={<ProcedureReport />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
