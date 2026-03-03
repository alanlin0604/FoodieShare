import { useState, useEffect } from 'react';
import api from '../api';
import GroupCard from '../components/GroupCard';

export default function GroupsPage() {
  const [groups, setGroups] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    const { data } = await api.get('/groups/');
    setGroups(data);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/groups/', { name });
      setName('');
      setShowCreate(false);
      loadGroups();
    } catch {
      setError('建立群組失敗。');
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/groups/join/', { group_code: code.toUpperCase() });
      setCode('');
      setShowJoin(false);
      loadGroups();
    } catch (err) {
      setError(err.response?.data?.detail || '加入群組失敗。');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">我的群組</h1>
        <div className="flex gap-2">
          <button
            onClick={() => { setShowCreate(!showCreate); setShowJoin(false); setError(''); }}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base transition-colors"
          >
            + 建立
          </button>
          <button
            onClick={() => { setShowJoin(!showJoin); setShowCreate(false); setError(''); }}
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base transition-colors"
          >
            加入
          </button>
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-sm sm:text-base text-center mb-4">{error}</p>
      )}

      {showCreate && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-4 mb-6 flex gap-3">
          <input
            type="text"
            placeholder="群組名稱"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg text-sm sm:text-base transition-colors shrink-0"
          >
            建立
          </button>
        </form>
      )}

      {showJoin && (
        <form onSubmit={handleJoin} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-4 mb-6 flex gap-3">
          <input
            type="text"
            placeholder="輸入 6 碼群組代碼"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            maxLength={6}
            required
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-amber-300 font-mono uppercase"
          />
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-lg text-sm sm:text-base transition-colors shrink-0"
          >
            加入
          </button>
        </form>
      )}

      <div className="space-y-3">
        {groups.length === 0 ? (
          <p className="text-gray-400 text-center py-12 text-base">
            還沒有群組，快建立一個或用代碼加入吧！
          </p>
        ) : (
          groups.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))
        )}
      </div>
    </div>
  );
}
