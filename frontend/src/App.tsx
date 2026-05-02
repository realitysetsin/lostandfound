import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddItem from './pages/AddItem';
import Lost from './pages/Lost';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddItem />} />
            <Route path="/lost" element={<Lost />} />
          </Routes>
        </main>
        
        <footer className="py-12 px-6 border-t border-gray-50 mt-20">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
              <div className="w-6 h-6 bg-gray-900 rounded flex items-center justify-center">
                <span className="text-white text-[10px] font-bold italic">FI</span>
              </div>
              <span className="text-sm font-bold tracking-tight">FoundIt Local</span>
            </div>
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} School Lost & Found Assistant. Entirely Local-First.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
