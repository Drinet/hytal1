import { useEffect, useState } from 'react';
import { Search, Filter, Package } from 'lucide-react';
import { supabase } from '../lib/supabase';
import PluginCard from '../components/PluginCard';
import type { Database } from '../types/database';

type Plugin = Database['public']['Tables']['plugins']['Row'];

export default function PluginsPage() {
  const [plugins, setPlugins] = useState<Plugin[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'downloads' | 'rating' | 'recent'>('downloads');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchPlugins();
  }, [sortBy]);

  const fetchPlugins = async () => {
    setLoading(true);
    try {
      let query = supabase.from('plugins').select('*');

      if (sortBy === 'downloads') {
        query = query.order('downloads', { ascending: false });
      } else if (sortBy === 'rating') {
        query = query.order('rating', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;

      if (error) throw error;
      setPlugins(data || []);
    } catch (error) {
      console.error('Error fetching plugins:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', ...Array.from(new Set(plugins.map(p => p.category)))];

  const filteredPlugins = plugins.filter(plugin => {
    const matchesSearch = plugin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plugin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plugin.author.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || plugin.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPlugins = filteredPlugins.filter(p => p.featured);
  const regularPlugins = filteredPlugins.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Hytale Plugins</h1>
          <p className="text-gray-400">Enhance your server with powerful plugins</p>
        </div>

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search plugins..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-cyan-900/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'downloads' | 'rating' | 'recent')}
                className="pl-12 pr-8 py-3 bg-slate-800 border border-cyan-900/30 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 appearance-none cursor-pointer min-w-[200px]"
              >
                <option value="downloads">Most Downloads</option>
                <option value="rating">Highest Rated</option>
                <option value="recent">Recently Added</option>
              </select>
            </div>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-800 text-gray-300 hover:bg-slate-700 border border-cyan-900/30'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent"></div>
          </div>
        ) : filteredPlugins.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-slate-800 rounded-2xl border border-cyan-900/30 p-12 max-w-md mx-auto">
              <Package className="h-16 w-16 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No plugins yet</h3>
              <p className="text-gray-400">
                Be the first to add a plugin to the list!
              </p>
            </div>
          </div>
        ) : (
          <>
            {featuredPlugins.length > 0 && (
              <div className="mb-12">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-yellow-500 to-amber-500 px-3 py-1 rounded-full">
                    <span className="text-slate-900 font-bold text-sm">FEATURED</span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredPlugins.map((plugin) => (
                    <PluginCard key={plugin.id} plugin={plugin} />
                  ))}
                </div>
              </div>
            )}

            {regularPlugins.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">All Plugins</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularPlugins.map((plugin) => (
                    <PluginCard key={plugin.id} plugin={plugin} />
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
