-- FlowMind Database Schema
-- Run this in your Supabase SQL Editor

-- Entries table
CREATE TABLE IF NOT EXISTS entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users,
  content TEXT NOT NULL,
  audio_url TEXT,
  transcript TEXT,
  context VARCHAR(20) DEFAULT 'personal',
  entry_type VARCHAR(20),
  status VARCHAR(20) DEFAULT 'raw',
  ai_summary TEXT,
  routed_to JSONB,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  processed_at TIMESTAMPTZ
);

-- Processing sessions table
CREATE TABLE IF NOT EXISTS processing_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users,
  entries_count INTEGER,
  actions_generated JSONB,
  briefing TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE processing_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own entries" ON entries
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users see own processing sessions" ON processing_sessions
  FOR ALL USING (auth.uid() = user_id);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_entries_user_id ON entries(user_id);
CREATE INDEX IF NOT EXISTS idx_entries_status ON entries(status);
CREATE INDEX IF NOT EXISTS idx_entries_context ON entries(context);
CREATE INDEX IF NOT EXISTS idx_entries_created_at ON entries(created_at DESC);
