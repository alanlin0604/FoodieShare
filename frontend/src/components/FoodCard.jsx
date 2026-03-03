export default function FoodCard({ food, onEdit, onDelete, onTogglePublic, readOnly }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden hover:shadow-md transition-shadow">
      {food.image && (
        <img
          src={food.image}
          alt={food.name}
          className="w-full object-cover"
          style={{ maxHeight: '12rem' }}
        />
      )}
      <div className="p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-800 text-base sm:text-lg truncate">{food.name}</h3>
            {food.category && (
              <span className="inline-block bg-orange-100 text-orange-700 text-xs sm:text-sm px-2 py-0.5 rounded-full mt-1">
                {food.category}
              </span>
            )}
            {food.note && (
              <p className="text-gray-500 text-sm mt-2 line-clamp-2">{food.note}</p>
            )}
          </div>
          {!readOnly && (
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={() => onTogglePublic(food)}
                className={`text-xs sm:text-sm px-2 py-1 rounded-full border transition-colors ${
                  food.is_public
                    ? 'bg-green-50 text-green-600 border-green-200'
                    : 'bg-gray-50 text-gray-400 border-gray-200'
                }`}
                title={food.is_public ? '公開' : '私人'}
              >
                {food.is_public ? '公開' : '私人'}
              </button>
              <button
                onClick={() => onEdit(food)}
                className="text-orange-500 hover:text-orange-700 text-sm sm:text-base"
              >
                編輯
              </button>
              <button
                onClick={() => onDelete(food.id)}
                className="text-red-400 hover:text-red-600 text-sm sm:text-base"
              >
                刪除
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
