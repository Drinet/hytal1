import { Server, Blocks, Sparkles } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: 'servers' | 'plugins') => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg1NiwgMTg5LCAyNDgsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl shadow-cyan-500/20">
                <Blocks className="h-16 w-16 text-white" />
              </div>
            </div>

            <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
              HYTALE<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">HUB</span>
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Discover the best Hytale servers and plugins. Join thriving communities and enhance your gameplay experience.
            </p>

            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => onNavigate('servers')}
                className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:scale-105"
              >
                <span className="flex items-center">
                  <Server className="h-5 w-5 mr-2" />
                  Browse Servers
                </span>
              </button>

              <button
                onClick={() => onNavigate('plugins')}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-lg border-2 border-cyan-500/30 hover:border-cyan-500/50 transition-all transform hover:scale-105"
              >
                <span className="flex items-center">
                  <Blocks className="h-5 w-5 mr-2" />
                  Browse Plugins
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-cyan-900/30 hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10">
            <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 border border-cyan-500/30">
              <Server className="h-7 w-7 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Server Discovery</h3>
            <p className="text-gray-400 leading-relaxed">
              Find and join the perfect Hytale server for your playstyle. From survival to creative, adventure to minigames.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-cyan-900/30 hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10">
            <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 border border-cyan-500/30">
              <Blocks className="h-7 w-7 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Plugin Library</h3>
            <p className="text-gray-400 leading-relaxed">
              Browse hundreds of plugins to customize your server. From essential tools to game-changing mechanics.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-cyan-900/30 hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10">
            <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 border border-cyan-500/30">
              <Sparkles className="h-7 w-7 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Community Driven</h3>
            <p className="text-gray-400 leading-relaxed">
              Built by the community, for the community. Discover content created by passionate Hytale enthusiasts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
