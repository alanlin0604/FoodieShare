import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(username, password);
      navigate('/');
    } catch {
      setError('帳號或密碼錯誤');
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-sm">
        <h1 className="text-2xl sm:text-3xl font-bold text-orange-500 text-center mb-6">
          FoodieShare
        </h1>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700 text-center mb-4">
          登入
        </h2>
        {error && (
          <p className="text-red-500 text-sm sm:text-base text-center mb-4">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="使用者名稱"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <input
            type="password"
            placeholder="密碼"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg text-base transition-colors"
          >
            登入
          </button>
        </form>
        <p className="text-center text-sm sm:text-base text-gray-500 mt-4">
          還沒有帳號？{' '}
          <Link to="/register" className="text-orange-500 hover:underline">
            註冊
          </Link>
        </p>
      </div>
    </div>
  );
}
