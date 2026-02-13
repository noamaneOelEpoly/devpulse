import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Activity } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-dark-900/80 backdrop-blur-xl border-b border-dark-600/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gradient-neon flex items-center justify-center">
              <Activity className="w-5 h-5 text-dark-900" />
            </div>
            <span className="font-mono font-bold text-lg text-white group-hover:text-neon transition-colors">
              DevPulse
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-dark-200 hover:text-neon transition-colors">Features</a>
            <a href="#dashboard" className="text-sm text-dark-200 hover:text-neon transition-colors">Dashboard</a>
            <a href="#integrations" className="text-sm text-dark-200 hover:text-neon transition-colors">Integrations</a>
            <a href="#pricing" className="text-sm text-dark-200 hover:text-neon transition-colors">Pricing</a>
            <Link
              to="/dashboard"
              className="px-4 py-2 text-sm font-medium bg-neon/10 text-neon border border-neon/30 rounded-lg hover:bg-neon/20 transition-all"
            >
              Live Demo →
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden text-dark-200 hover:text-neon">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-3">
              <a href="#features" className="text-dark-200 hover:text-neon px-3 py-2">Features</a>
              <a href="#dashboard" className="text-dark-200 hover:text-neon px-3 py-2">Dashboard</a>
              <a href="#integrations" className="text-dark-200 hover:text-neon px-3 py-2">Integrations</a>
              <a href="#pricing" className="text-dark-200 hover:text-neon px-3 py-2">Pricing</a>
              <Link to="/dashboard" className="text-neon font-medium px-3 py-2">Live Demo →</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
