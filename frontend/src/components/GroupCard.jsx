import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function GroupCard({ group }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(group.group_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // fallback
    }
  };

  return (
    <Link
      to={`/groups/${group.id}`}
      className="block bg-white rounded-2xl shadow-sm border border-orange-100 p-4 sm:p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-gray-800 text-base sm:text-lg truncate">{group.name}</h3>
          <p className="text-gray-400 text-sm mt-1">
            建立者：{group.created_by_username}
          </p>
        </div>
        <div className="text-right shrink-0">
          <button
            onClick={handleCopyCode}
            className="bg-orange-50 hover:bg-orange-100 text-orange-600 font-mono text-sm sm:text-base px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            title="點擊複製代碼"
          >
            {copied ? '已複製!' : group.group_code}
          </button>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            {group.member_count} 位成員
          </p>
        </div>
      </div>
    </Link>
  );
}
