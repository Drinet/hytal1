/*
  # Create Hytale Server List and Plugins Database

  ## New Tables
  
  ### `servers`
  - `id` (uuid, primary key) - Unique identifier for each server
  - `name` (text) - Server name
  - `description` (text) - Server description
  - `ip_address` (text) - Server IP address
  - `website_url` (text, optional) - Server website URL
  - `discord_url` (text, optional) - Server Discord invite URL
  - `banner_image` (text, optional) - Banner image URL
  - `player_count` (integer) - Current player count
  - `max_players` (integer) - Maximum player capacity
  - `version` (text) - Hytale version
  - `game_modes` (text array) - Game modes available
  - `featured` (boolean) - Whether server is featured
  - `votes` (integer) - Number of votes
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `plugins`
  - `id` (uuid, primary key) - Unique identifier for each plugin
  - `name` (text) - Plugin name
  - `description` (text) - Plugin description
  - `author` (text) - Plugin author name
  - `version` (text) - Plugin version
  - `download_url` (text, optional) - Download link
  - `source_url` (text, optional) - Source code URL
  - `icon_image` (text, optional) - Plugin icon URL
  - `category` (text) - Plugin category
  - `downloads` (integer) - Download count
  - `rating` (numeric) - Average rating (0-5)
  - `featured` (boolean) - Whether plugin is featured
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Enable RLS on both tables
  - Add policies for public read access (anyone can view)
  - Write access will be handled by admin authentication in future
*/

-- Create servers table
CREATE TABLE IF NOT EXISTS servers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  ip_address text NOT NULL,
  website_url text,
  discord_url text,
  banner_image text,
  player_count integer DEFAULT 0,
  max_players integer DEFAULT 100,
  version text DEFAULT 'Latest',
  game_modes text[] DEFAULT '{}',
  featured boolean DEFAULT false,
  votes integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create plugins table
CREATE TABLE IF NOT EXISTS plugins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  author text NOT NULL,
  version text NOT NULL,
  download_url text,
  source_url text,
  icon_image text,
  category text NOT NULL,
  downloads integer DEFAULT 0,
  rating numeric(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE servers ENABLE ROW LEVEL SECURITY;
ALTER TABLE plugins ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Anyone can view servers"
  ON servers FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view plugins"
  ON plugins FOR SELECT
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_servers_featured ON servers(featured, votes DESC);
CREATE INDEX IF NOT EXISTS idx_servers_created_at ON servers(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_plugins_featured ON plugins(featured, downloads DESC);
CREATE INDEX IF NOT EXISTS idx_plugins_category ON plugins(category);
CREATE INDEX IF NOT EXISTS idx_plugins_created_at ON plugins(created_at DESC);