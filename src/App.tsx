import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import AuthModule from './components/AuthModule';
import Dashboard from './components/Dashboard';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {!isAuthenticated ? (
          <AuthModule onAuthenticated={() => setIsAuthenticated(true)} />
        ) : (
          <Dashboard />
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;