import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AIEditor from './pages/AIEditor';
import AIChat from './pages/AIChat';
import VivaSimulator from './pages/VivaSimulator';
import Resources from './pages/Resources';
import StudentGroups from './pages/StudentGroups';
import Messaging from './pages/Messaging';
import ProgressTracker from './pages/ProgressTracker';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Pricing from './pages/Pricing';
import ProjectCreation from './pages/ProjectCreation';
import ExportModule from './pages/ExportModule';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/editor" element={<AIEditor />} />
        <Route path="/chat" element={<AIChat />} />
        <Route path="/viva" element={<VivaSimulator />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/groups" element={<StudentGroups />} />
        <Route path="/messages" element={<Messaging />} />
        <Route path="/tracker" element={<ProgressTracker />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/create-project" element={<ProjectCreation />} />
        <Route path="/export" element={<ExportModule />} />
      </Routes>
    </Router>
  );
}

export default App;
