export interface Database {
  public: {
    Tables: {
      servers: {
        Row: {
          id: string;
          name: string;
          description: string;
          ip_address: string;
          website_url: string | null;
          discord_url: string | null;
          banner_image: string | null;
          player_count: number;
          max_players: number;
          version: string;
          game_modes: string[];
          featured: boolean;
          votes: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['servers']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['servers']['Insert']>;
      };
      plugins: {
        Row: {
          id: string;
          name: string;
          description: string;
          author: string;
          version: string;
          download_url: string | null;
          source_url: string | null;
          icon_image: string | null;
          category: string;
          downloads: number;
          rating: number;
          featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['plugins']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['plugins']['Insert']>;
      };
    };
  };
}
