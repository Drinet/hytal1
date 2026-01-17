import { Users, ThumbsUp, ExternalLink, MessageCircle } from 'lucide-react';
import type { Database } from '../types/database';

type Server = Database['public']['Tables']['servers']['Row'];

interface ServerCardProps {
  server: Server;
}

export default function ServerCard({ server }: ServerCardProps) {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-cyan-900/30 overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10 group">
      {server.banner_image && (
        <div className="h-48 bg-gradient-to-br from-blue-900 to-slate-800 overflow-hidden">
          <img
            src={server.banner_image}
            alt={server.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
              {server.name}
            </h3>
            {server.featured && (
              <span className="inline-block px-2 py-1 text-xs font-semibold bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-900 rounded">
                FEATURED
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-cyan-400">
            <ThumbsUp className="h-4 w-4" />
            <span className="font-semibold">{server.votes}</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {server.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">IP Address:</span>
            <code className="bg-slate-950/50 px-3 py-1 rounded text-cyan-400 font-mono">
              {server.ip_address}
            </code>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 flex items-center">
              <Users className="h-4 w-4 mr-1" />
              Players:
            </span>
            <span className="text-white font-semibold">
              {server.player_count} / {server.max_players}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Version:</span>
            <span className="text-white">{server.version}</span>
          </div>
        </div>

        {server.game_modes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {server.game_modes.map((mode, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-400 rounded border border-cyan-500/30"
              >
                {mode}
              </span>
            ))}
          </div>
        )}

        <div className="flex space-x-2">
          {server.website_url && (
            <a
              href={server.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg border border-cyan-500/30 hover:border-cyan-500/50 transition-all"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Website
            </a>
          )}
          {server.discord_url && (
            <a
              href={server.discord_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg border border-blue-500/30 hover:border-blue-500/50 transition-all"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Discord
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
