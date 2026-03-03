import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import FoodCard from '../components/FoodCard';

export default function GroupDetailPage() {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberFoods, setMemberFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api.get(`/groups/${id}/`).then((res) => {
      setGroup(res.data);
      setLoading(false);
    });
  }, [id]);

  const viewMemberFoods = async (userId, username) => {
    const { data } = await api.get(`/groups/${id}/members/${userId}/foods/`);
    setMemberFoods(data);
    setSelectedMember(username);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(group.group_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // fallback
    }
  };

  // Group member foods by category
  const groupedMemberFoods = useMemo(() => {
    const groups = {};
    memberFoods.forEach((food) => {
      const cat = food.category || '未分類';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(food);
    });
    return groups;
  }, [memberFoods]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-orange-500 text-lg">載入中...</div>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-gray-500 text-lg">找不到此群組。</p>
        <Link to="/groups" className="text-orange-500 hover:underline">
          返回群組列表
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Link to="/groups" className="text-orange-500 hover:underline text-sm sm:text-base">
        &larr; 返回群組列表
      </Link>

      <div className="mt-4 bg-white rounded-2xl shadow-sm border border-orange-100 p-5 sm:p-6 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{group.name}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm sm:text-base text-gray-500">
          <span>建立者：{group.created_by_username}</span>
          <button
            onClick={handleCopyCode}
            className="bg-orange-50 hover:bg-orange-100 text-orange-600 font-mono text-sm sm:text-base px-3 py-1 rounded-lg transition-colors cursor-pointer"
            title="點擊複製代碼"
          >
            {copied ? '已複製!' : group.group_code}
          </button>
        </div>
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-3">
        成員（{group.members.length}）
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {group.members.map((member) => (
          <button
            key={member.user_id}
            onClick={() => viewMemberFoods(member.user_id, member.username)}
            className={`text-left bg-white rounded-xl border p-3 sm:p-4 hover:shadow-md transition-shadow ${
              selectedMember === member.username
                ? 'border-orange-400 shadow-md ring-2 ring-orange-200'
                : 'border-gray-100'
            }`}
          >
            <p className="font-bold text-gray-800 text-sm sm:text-base truncate">{member.username}</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">點擊查看公開美食</p>
          </button>
        ))}
      </div>

      {selectedMember && (
        <>
          <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-3">
            {selectedMember} 的公開美食
          </h2>
          {memberFoods.length === 0 ? (
            <p className="text-gray-400 text-center py-8 text-base">
              沒有公開的美食項目。
            </p>
          ) : (
            Object.entries(groupedMemberFoods).map(([category, items]) => (
              <div key={category} className="mb-6">
                <h3 className="text-sm sm:text-base font-semibold text-gray-500 tracking-wide mb-2 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-orange-400"></span>
                  {category}
                  <span className="text-gray-300 font-normal">({items.length})</span>
                </h3>
                <div className="space-y-3">
                  {items.map((food) => (
                    <FoodCard key={food.id} food={food} readOnly />
                  ))}
                </div>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}
