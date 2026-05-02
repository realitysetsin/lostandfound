import { Link } from 'react-router-dom';
import { Search, PlusCircle, Home as HomeIcon } from 'lucide-react';
import StatusIndicator from './StatusIndicator';

const Navbar = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 py-3 px-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-1 group">
            <span className="text-2xl font-black tracking-tighter text-blue-600">F</span>
            <span className="text-2xl font-black tracking-tighter text-red-500">o</span>
            <span className="text-2xl font-black tracking-tighter text-yellow-500">u</span>
            <span className="text-2xl font-black tracking-tighter text-blue-600">n</span>
            <span className="text-2xl font-black tracking-tighter text-green-600">d</span>
            <span className="text-2xl font-black tracking-tighter text-red-500">I</span>
            <span className="text-2xl font-black tracking-tighter text-blue-600">t</span>
          </Link>
          
          <div className="hidden md:block">
            <StatusIndicator />
          </div>
        </div>
        
        <div className="flex gap-1">
          <Link to="/lost" className="px-4 py-2 text-sm text-gray-500 hover:text-gray-900 transition-colors font-medium rounded-full hover:bg-gray-50">
            Search
          </Link>
          <Link to="/add" className="px-4 py-2 text-sm text-gray-500 hover:text-gray-900 transition-colors font-medium rounded-full hover:bg-gray-50">
            Report Found
          </Link>
          <div className="ml-4 flex items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm cursor-pointer">
              CB
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
