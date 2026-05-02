import { Link } from 'react-router-dom';
import { Search, PlusCircle, Home as HomeIcon } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
            <Search className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">FoundIt</span>
        </Link>
        
        <div className="flex gap-8">
          <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">
            <HomeIcon size={18} />
            <span>Home</span>
          </Link>
          <Link to="/lost" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">
            <Search size={18} />
            <span>Search Lost</span>
          </Link>
          <Link to="/add" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">
            <PlusCircle size={18} />
            <span>Found Item</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
