import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-orange-500 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl sm:text-2xl font-bold tracking-wide">
          FoodieShare
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/" className="text-sm sm:text-base hover:text-orange-100 transition-colors">
            我的美食
          </Link>
          <Link to="/groups" className="text-sm sm:text-base hover:text-orange-100 transition-colors">
            群組
          </Link>
          <span className="text-orange-100 text-sm hidden sm:inline">
            {user.username}
          </span>
          <button
            onClick={handleLogout}
            className="bg-orange-600 hover:bg-orange-700 px-3 py-1.5 rounded-lg text-sm transition-colors"
          >
            登出
          </button>
        </div>
      </div>
    </nav>
  );
}
