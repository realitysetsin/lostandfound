import { Link } from 'react-router-dom';
import { Search, PlusCircle, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      <div className="mb-8 p-4 bg-blue-50 rounded-2xl">
        <Search className="w-16 h-16 text-blue-600" />
      </div>
      
      <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
        Local-First <span className="text-blue-600">Lost & Found.</span>
      </h1>
      
      <p className="text-xl text-gray-600 max-w-2xl mb-12 leading-relaxed">
        AI-powered item identification and semantic search for your school. 
        Secure, private, and entirely local.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <Link 
          to="/lost" 
          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          I Lost Something
          <ArrowRight size={20} />
        </Link>
        <Link 
          to="/add" 
          className="flex-1 flex items-center justify-center gap-2 bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-xl font-bold hover:border-blue-200 transition-all"
        >
          <PlusCircle size={20} className="text-blue-600" />
          I Found Something
        </Link>
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl text-left">
        <div>
          <h3 className="font-bold text-gray-900 mb-2">Vision Analysis</h3>
          <p className="text-gray-500 text-sm">Automatically extracts brand, color, and model from photos using Florence-2.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2">Semantic Search</h3>
          <p className="text-gray-500 text-sm">Search with natural language like "purple bottle" instead of rigid keywords.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2">Privacy First</h3>
          <p className="text-gray-500 text-sm">All data stays on campus. No cloud dependencies or external trackers.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
