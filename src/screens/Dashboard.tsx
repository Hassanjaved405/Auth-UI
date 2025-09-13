import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCopy, FiTrash2, FiUser, FiMenu, FiX } from 'react-icons/fi';

const Dashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiKeys, setApiKeys] = useState([
    { id: 1, key: '********••••', masked: true },
    { id: 2, key: '********••••', masked: true }
  ]);

  const handleGenerateKey = () => {
    const newKey = {
      id: apiKeys.length + 1,
      key: `sk_live_${Math.random().toString(36).substring(2, 15)}`,
      masked: false
    };
    setApiKeys([...apiKeys, newKey]);
    // Mask after 5 seconds
    setTimeout(() => {
      setApiKeys(prev => prev.map(k => 
        k.id === newKey.id ? { ...k, masked: true, key: '********••••' } : k
      ));
    }, 5000);
  };

  const handleCopyKey = (key: string) => {
    if (!key.includes('*')) {
      navigator.clipboard.writeText(key);
      alert('API key copied to clipboard!');
    }
  };

  const handleDeleteKey = (id: number) => {
    setApiKeys(apiKeys.filter(key => key.id !== id));
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile menu button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-lg"
      >
        {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 fixed lg:static inset-y-0 left-0 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40`}>
        <div className="p-6">
          <h2 className="text-xl font-bold mb-8 mt-10 lg:mt-0">Menu</h2>
          <nav className="space-y-2">
            <Link 
              to="/dashboard" 
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              onClick={() => setSidebarOpen(false)}
            >
              Dashboard
            </Link>
            <Link 
              to="/profile" 
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(false)}
            >
              Profile
            </Link>
            <Link 
              to="/reset-password" 
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(false)}
            >
              Reset Password
            </Link>
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 ml-0 lg:ml-0">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 mt-12 lg:mt-0">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-0">Welcome, Andrew</h1>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-400 rounded-full flex items-center justify-center">
                <FiUser className="text-white text-lg sm:text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-lg sm:text-xl font-bold">API Keys</h2>
              <button
                onClick={handleGenerateKey}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 sm:px-6 rounded-lg transition duration-200"
              >
                Generate API Key
              </button>
            </div>

            <div className="space-y-4 overflow-x-auto">
              {apiKeys.map((apiKey) => (
                <div key={apiKey.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg gap-3">
                  <code className="font-mono text-xs sm:text-sm flex-1 break-all">
                    {apiKey.key}
                  </code>
                  <div className="flex space-x-2 self-end sm:self-auto">
                    <button
                      onClick={() => handleCopyKey(apiKey.key)}
                      className="p-2 text-gray-600 hover:text-blue-600 transition"
                      title="Copy"
                    >
                      <FiCopy />
                    </button>
                    <button
                      onClick={() => handleDeleteKey(apiKey.id)}
                      className="p-2 text-gray-600 hover:text-red-600 transition"
                      title="Delete"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {apiKeys.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                No API keys yet. Generate your first key to get started.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;