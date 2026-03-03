import { useState, useEffect, useMemo } from 'react';
import api from '../api';
import FoodCard from '../components/FoodCard';

export default function FoodListPage() {
  const [foods, setFoods] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [form, setForm] = useState({ name: '', category: '', note: '', is_public: false });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [filterCategory, setFilterCategory] = useState('__all__');

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    const { data } = await api.get('/foods/');
    setFoods(data);
  };

  const categories = useMemo(() => {
    const cats = new Set();
    foods.forEach((f) => { if (f.category) cats.add(f.category); });
    return [...cats].sort();
  }, [foods]);

  const groupedFoods = useMemo(() => {
    const filtered = filterCategory === '__all__'
      ? foods
      : filterCategory === ''
        ? foods.filter((f) => !f.category)
        : foods.filter((f) => f.category === filterCategory);

    const groups = {};
    filtered.forEach((food) => {
      const cat = food.category || '未分類';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(food);
    });
    return groups;
  }, [foods, filterCategory]);

  const resetForm = () => {
    setForm({ name: '', category: '', note: '', is_public: false });
    setImage(null);
    setImagePreview(null);
    setIsNewCategory(false);
    setEditingFood(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('category', form.category);
    fd.append('note', form.note);
    fd.append('is_public', form.is_public);
    if (image) {
      fd.append('image', image);
    }

    if (editingFood) {
      await api.patch(`/foods/${editingFood.id}/`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    } else {
      await api.post('/foods/', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }
    resetForm();
    loadFoods();
  };

  const handleEdit = (food) => {
    const existingCat = food.category || '';
    const catExists = categories.includes(existingCat);
    setForm({
      name: food.name,
      category: existingCat,
      note: food.note,
      is_public: food.is_public,
    });
    setIsNewCategory(existingCat && !catExists);
    setImage(null);
    setImagePreview(food.image || null);
    setEditingFood(food);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('確定要刪除這個美食項目嗎？')) return;
    await api.delete(`/foods/${id}/`);
    loadFoods();
  };

  const handleTogglePublic = async (food) => {
    await api.patch(`/foods/${food.id}/`, { is_public: !food.is_public });
    loadFoods();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCategorySelect = (e) => {
    const val = e.target.value;
    if (val === '__new__') {
      setIsNewCategory(true);
      setForm({ ...form, category: '' });
    } else {
      setIsNewCategory(false);
      setForm({ ...form, category: val });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">我的美食</h1>
        <button
          onClick={() => { resetForm(); setShowForm(!showForm); }}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base transition-colors"
        >
          {showForm ? '取消' : '+ 新增美食'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-4 sm:p-5 mb-6 space-y-3">
          <input
            type="text"
            placeholder="美食名稱"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-orange-300"
          />

          {isNewCategory ? (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="輸入新分類名稱"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                autoFocus
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
              <button
                type="button"
                onClick={() => { setIsNewCategory(false); setForm({ ...form, category: '' }); }}
                className="text-gray-400 hover:text-gray-600 text-sm px-3"
              >
                取消
              </button>
            </div>
          ) : (
            <select
              value={form.category}
              onChange={handleCategorySelect}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-700"
            >
              <option value="">未分類</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
              <option value="__new__">+ 新增分類...</option>
            </select>
          )}

          <textarea
            placeholder="筆記..."
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            rows={2}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <div>
            <label className="block text-sm sm:text-base text-gray-600 mb-1">上傳圖片</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm sm:text-base text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-orange-50 file:text-orange-600 hover:file:bg-orange-100"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="預覽"
                className="mt-2 w-full max-h-48 object-cover rounded-lg border border-gray-200"
              />
            )}
          </div>
          <label className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
            <input
              type="checkbox"
              checked={form.is_public}
              onChange={(e) => setForm({ ...form, is_public: e.target.checked })}
              className="accent-orange-500 w-4 h-4"
            />
            公開分享給群組成員
          </label>
          <button
            type="submit"
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-colors"
          >
            {editingFood ? '更新' : '新增'}
          </button>
        </form>
      )}

      {/* Category filter bar */}
      {foods.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          <button
            onClick={() => setFilterCategory('__all__')}
            className={`text-xs sm:text-sm px-3 py-1.5 rounded-full border transition-colors ${
              filterCategory === '__all__'
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
            }`}
          >
            全部
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`text-xs sm:text-sm px-3 py-1.5 rounded-full border transition-colors ${
                filterCategory === cat
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
              }`}
            >
              {cat}
            </button>
          ))}
          {foods.some((f) => !f.category) && (
            <button
              onClick={() => setFilterCategory('')}
              className={`text-xs sm:text-sm px-3 py-1.5 rounded-full border transition-colors ${
                filterCategory === ''
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
              }`}
            >
              未分類
            </button>
          )}
        </div>
      )}

      {/* Food list grouped by category */}
      {foods.length === 0 ? (
        <p className="text-gray-400 text-center py-12 text-base">
          還沒有美食項目，快來新增你的最愛吧！
        </p>
      ) : Object.keys(groupedFoods).length === 0 ? (
        <p className="text-gray-400 text-center py-12 text-base">
          此分類沒有美食項目。
        </p>
      ) : (
        Object.entries(groupedFoods).map(([category, items]) => (
          <div key={category} className="mb-6">
            <h2 className="text-sm sm:text-base font-semibold text-gray-500 tracking-wide mb-2 flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-orange-400"></span>
              {category}
              <span className="text-gray-300 font-normal">({items.length})</span>
            </h2>
            <div className="space-y-3">
              {items.map((food) => (
                <FoodCard
                  key={food.id}
                  food={food}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onTogglePublic={handleTogglePublic}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
