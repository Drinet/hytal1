import { Server, Blocks } from 'lucide-react';

interface HeaderProps {
  currentPage: 'home' | 'servers' | 'plugins';
  onNavigate: (page: 'home' | 'servers' | 'plugins') => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border-b border-cyan-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 text-white hover:text-cyan-400 transition-colors"
            >
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-lg">
                <Blocks className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-wider">HYTALE<span className="text-cyan-400">HUB</span></span>
            </button>
          </div>

          <nav className="flex space-x-1">
            <button
              onClick={() => onNavigate('servers')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 'servers'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Server className="h-4 w-4" />
                <span>Servers</span>
              </div>
            </button>
            <button
              onClick={() => onNavigate('plugins')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                currentPage === 'plugins'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Blocks className="h-4 w-4" />
                <span>Plugins</span>
              </div>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
