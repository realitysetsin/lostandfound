import { Link } from 'react-router-dom';
import { Search, PlusCircle, ArrowRight, Shield, Zap, Globe } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-purple-50 rounded-full blur-[100px]" />
      </div>

      <div className="flex flex-col items-center text-center max-w-3xl animate-in fade-in zoom-in duration-700">
        <div className="mb-10 inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold border border-blue-100 shadow-sm">
          <Zap size={14} className="fill-blue-600" />
          <span>v1.0 Now Live - Powered by Florence-2</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-8 tracking-tight leading-[1.1]">
          Lost it? <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Find it.</span>
        </h1>
        
        <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
          The world's first local-first, AI-driven school lost & found. 
          Identify items instantly with vision analysis and find them with semantic search.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 w-full max-w-lg mb-20">
          <Link 
            to="/lost" 
            className="flex-1 flex items-center justify-center gap-3 bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-black transition-all shadow-2xl shadow-gray-200 active:scale-95"
          >
            I Lost Something
            <Search size={20} className="text-blue-400" />
          </Link>
          <Link 
            to="/add" 
            className="flex-1 flex items-center justify-center gap-3 bg-white text-gray-900 border-2 border-gray-100 px-10 py-5 rounded-2xl font-bold hover:border-gray-300 transition-all active:scale-95"
          >
            I Found Something
            <PlusCircle size={20} className="text-blue-600" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="p-6 bg-white/50 backdrop-blur-sm border border-gray-100 rounded-3xl text-left hover:border-blue-200 transition-colors group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
              <Zap className="text-blue-600 group-hover:text-white transition-colors" size={20} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Vision Analysis</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Automatically extracts brand, color, and category using Florence-2-base.</p>
          </div>
          
          <div className="p-6 bg-white/50 backdrop-blur-sm border border-gray-100 rounded-3xl text-left hover:border-blue-200 transition-colors group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
              <Globe className="text-blue-600 group-hover:text-white transition-colors" size={20} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Semantic Search</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Search with natural language. No more scrolling through hundreds of photos.</p>
          </div>
          
          <div className="p-6 bg-white/50 backdrop-blur-sm border border-gray-100 rounded-3xl text-left hover:border-blue-200 transition-colors group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
              <Shield className="text-blue-600 group-hover:text-white transition-colors" size={20} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Private & Local</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Runs entirely on your machine. Your data never leaves the school network.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
