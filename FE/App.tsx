import React from 'react';
import { LoginPage } from './components/LoginPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      <LoginPage />
    </div>
  );
};

export default App;