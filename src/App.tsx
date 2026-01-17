import { useState } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ServersPage from './pages/ServersPage';
import PluginsPage from './pages/PluginsPage';

type Page = 'home' | 'servers' | 'plugins';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-slate-900">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />

      {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
      {currentPage === 'servers' && <ServersPage />}
      {currentPage === 'plugins' && <PluginsPage />}
    </div>
  );
}

export default App;
