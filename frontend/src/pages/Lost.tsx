import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Info, Tag, Calendar, Loader2 } from 'lucide-react';

interface Item {
  _id: string;
  brand: string;
  itemModel: string;
  color: string;
  description: string;
  imagePath: string;
  score?: number;
  createdAt: string;
}

const Lost = () => {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Initial load
  useEffect(() => {
    fetchLatest();
  }, []);

  const fetchLatest = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3001/api/items');
      setItems(response.data);
    } catch (error) {
      console.error('Failed to fetch items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const response = await axios.get(`http://localhost:3001/api/items/search?query=${query}`);
      setItems(response.data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Search Header */}
      <div className="flex flex-col items-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">What did you lose?</h1>
        <form onSubmit={handleSearch} className="w-full max-w-2xl relative group">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Search by color, brand, or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-16 pr-24 py-5 rounded-full border border-gray-100 bg-white shadow-lg shadow-gray-100/50 focus:border-transparent focus:outline-none focus:ring-4 focus:ring-blue-50/50 transition-all text-lg group-hover:shadow-xl group-hover:shadow-gray-200/50"
          />
          <button 
            type="submit"
            className="absolute right-3 top-2 bottom-2 px-6 bg-gray-900 text-white rounded-full hover:bg-black transition-all font-bold text-sm shadow-sm active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Search'}
          </button>
        </form>
        <div className="mt-6 flex gap-3">
          <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-bold uppercase rounded-full tracking-wider border border-gray-100">AI Powered</span>
          <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-bold uppercase rounded-full tracking-wider border border-gray-100">Local Inference</span>
        </div>
      </div>

      {/* Results Grid */}
      {loading && items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 opacity-50">
          <Loader2 size={40} className="animate-spin mb-4" />
          <p>Searching through local records...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div 
              key={item._id} 
              className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="h-56 bg-gray-50 relative overflow-hidden">
                <img 
                  src={`http://localhost:3001/images/${item.imagePath}`} 
                  alt={item.description}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                {item.score !== undefined && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {Math.round(item.score * 100)}% Match
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-md tracking-wider">
                    {item.brand}
                  </span>
                  <span className="px-2 py-1 bg-gray-50 text-gray-500 text-[10px] font-bold uppercase rounded-md tracking-wider">
                    {item.itemModel}
                  </span>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-1 capitalize">{item.color} {item.itemModel}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-6 leading-relaxed">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                    <Calendar size={14} />
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                  <button className="text-blue-600 font-bold text-xs hover:underline flex items-center gap-1">
                    Details
                    <Info size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="text-gray-300" size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-900">No items found</h2>
          <p className="text-gray-500">Try adjusting your search query or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default Lost;
