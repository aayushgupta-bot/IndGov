import React, { useState } from 'react';
import { GanttChart, Home, Search, UserCircle2 } from 'lucide-react';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import SubmitRequest from './pages/SubmitRequest';
import TrackRequest from './pages/TrackRequest';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg">
          <div className="p-4">
            <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
              <Home className="w-6 h-6" />
              SmartCitizen
            </h2>
          </div>
          <nav className="mt-8">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left ${
                currentPage === 'dashboard'
                  ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Home className="w-5 h-5" />
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('submit')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left ${
                currentPage === 'submit'
                  ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <GanttChart className="w-5 h-5" />
              Submit Request
            </button>
            <button
              onClick={() => setCurrentPage('track')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left ${
                currentPage === 'track'
                  ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Search className="w-5 h-5" />
              Track Request
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-semibold text-gray-800">
                {currentPage === 'dashboard' && 'Dashboard'}
                {currentPage === 'submit' && 'Submit New Request'}
                {currentPage === 'track' && 'Track Your Request'}
              </h1>
              <div className="flex items-center gap-3">
                <UserCircle2 className="w-8 h-8 text-gray-600" />
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="text-sm text-gray-600 hover:text-red-600"
                >
                  Logout
                </button>
              </div>
            </header>

            {currentPage === 'dashboard' && <Dashboard setCurrentPage={setCurrentPage} />}
            {currentPage === 'submit' && <SubmitRequest />}
            {currentPage === 'track' && <TrackRequest />}
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;