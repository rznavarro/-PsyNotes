import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Stethoscope } from 'lucide-react';

export const Header = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Stethoscope className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-semibold text-gray-900">FisioTrack</h1>
        </div>

        {currentUser && (
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-sm">
              {currentUser.name} <span className="text-gray-400">({currentUser.email})</span>
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Salir</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
