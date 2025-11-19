import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewCase from './pages/NewCase';
import CaseList from './pages/CaseList';
import CaseDetail from './pages/CaseDetail';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { useCaseStore } from './store/caseStore';

function App() {
  const setBackendUrl = useCaseStore((state) => state.setBackendUrl);

  useEffect(() => {
    // Get backend URL from Electron
    if (window.electron) {
      window.electron.getBackendUrl().then((url) => {
        setBackendUrl(url);
      });
    }
  }, [setBackendUrl]);

  return (
    <FluentProvider theme={webLightTheme}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new-case" element={<NewCase />} />
            <Route path="/cases" element={<CaseList />} />
            <Route path="/cases/:id" element={<CaseDetail />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </Router>
    </FluentProvider>
  );
}

export default App;
