import { useState } from 'react';
import AppHeader from './components/AppHeader.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import { navItems } from './data/dashboardData.js';
import './App.css';

function App() {
  const [activeNavId, setActiveNavId] = useState('dashboard');
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleSelectNav = (id) => {
    setActiveNavId(id);
    setIsNavOpen(false);
  };

  const activeLabel = navItems.find((item) => item.id === activeNavId)?.label ?? '';

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Sari la conținutul principal
      </a>
      <AppHeader isNavOpen={isNavOpen} onToggleNav={() => setIsNavOpen((open) => !open)} />
      <div className="app-main-wrapper">
        <Sidebar
          items={navItems}
          activeId={activeNavId}
          onSelect={handleSelectNav}
          isOpen={isNavOpen}
          onClose={() => setIsNavOpen(false)}
        />
        <main className="app-content" id="main-content">
          {activeNavId === 'dashboard' ? (
            <Dashboard />
          ) : (
            <div className="placeholder-panel" role="status">
              <h1>{activeLabel}</h1>
              <p>Această secțiune este în dezvoltare și va fi disponibilă într-o versiune viitoare.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
