import { useEffect, useState } from 'react';
import { Search, Filter, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';
import ServerCard from '../components/ServerCard';
import type { Database } from '../types/database';

type Server = Database['public']['Tables']['servers']['Row'];

export default function ServersPage() {
  const [servers, setServers] = useState<Server[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'votes' | 'players' | 'recent'>('votes');

  useEffect(() => {
    fetchServers();
  }, [sortBy]);

  const fetchServers = async () => {
    setLoading(true);
    try {
      let query = supabase.from('servers').select('*');

      if (sortBy === 'votes') {
        query = query.order('votes', { ascending: false });
      } else if (sortBy === 'players') {
        query = query.order('player_count', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;

      if (error) throw error;
      setServers(data || []);
    } catch (error) {
      console.error('Error fetching servers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredServers = servers.filter(server =>
    server.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    server.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const featuredServers = filteredServers.filter(s => s.featured);
  const regularServers = filteredServers.filter(s => !s.featured);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Hytale Servers</h1>
          <p className="text-gray-400">Discover and join amazing Hytale communities</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search servers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-cyan-900/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'votes' | 'players' | 'recent')}
              className="pl-12 pr-8 py-3 bg-slate-800 border border-cyan-900/30 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 appearance-none cursor-pointer min-w-[200px]"
            >
              <option value="votes">Most Voted</option>
              <option value="players">Most Players</option>
              <option value="recent">Recently Added</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent"></div>
          </div>
        ) : filteredServers.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-slate-800 rounded-2xl border border-cyan-900/30 p-12 max-w-md mx-auto">
              <TrendingUp className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No servers yet</h3>
              <p className="text-gray-400">
                Be the first to add a server to the list!
              </p>
            </div>
          </div>
        ) : (
          <>
            {featuredServers.length > 0 && (
              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-yellow-500 to-amber-500 px-3 py-1 rounded-full">
                    <span className="text-slate-900 font-bold text-sm">FEATURED</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {featuredServers.map((server) => (
                    <ServerCard key={server.id} server={server} />
                  ))}
                </div>
              </div>
            )}

            {regularServers.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">All Servers</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {regularServers.map((server) => (
                    <ServerCard key={server.id} server={server} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
