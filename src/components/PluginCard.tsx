import { Download, Star, ExternalLink, Code } from 'lucide-react';
import type { Database } from '../types/database';

type Plugin = Database['public']['Tables']['plugins']['Row'];

interface PluginCardProps {
  plugin: Plugin;
}

export default function PluginCard({ plugin }: PluginCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'fill-yellow-500 text-yellow-500'
            : 'text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-cyan-900/30 overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10 group">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start space-x-3 flex-1">
            {plugin.icon_image && (
              <img
                src={plugin.icon_image}
                alt={plugin.name}
                className="w-12 h-12 rounded-lg border border-cyan-900/30"
              />
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors truncate">
                {plugin.name}
              </h3>
              <p className="text-sm text-gray-400">by {plugin.author}</p>
            </div>
          </div>
          {plugin.featured && (
            <span className="inline-block px-2 py-1 text-xs font-semibold bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-900 rounded">
              FEATURED
            </span>
          )}
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {plugin.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            {renderStars(plugin.rating)}
            <span className="ml-2 text-sm text-gray-400">
              ({plugin.rating.toFixed(1)})
            </span>
          </div>
          <div className="flex items-center text-cyan-400">
            <Download className="h-4 w-4 mr-1" />
            <span className="font-semibold text-sm">{plugin.downloads.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4 text-sm">
          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/30">
            {plugin.category}
          </span>
          <span className="text-gray-400">
            v{plugin.version}
          </span>
        </div>

        <div className="flex space-x-2">
          {plugin.download_url && (
            <a
              href={plugin.download_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-all font-semibold"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </a>
          )}
          {plugin.source_url && (
            <a
              href={plugin.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all"
            >
              <Code className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
