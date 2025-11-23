/*
  # Create registrations table

  1. New Tables
    - `registrations`
      - `id` (uuid, primary key) - Unique identifier for each registration
      - `full_name` (text) - Registrant's full name
      - `email` (text) - Registrant's email address
      - `phone` (text) - Registrant's phone number
      - `created_at` (timestamptz) - Registration timestamp
  
  2. Security
    - Enable RLS on `registrations` table
    - Add policy for anyone to insert registrations
    - Add policy for anyone to read registrations (for display purposes)
*/

CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert registrations"
  ON registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view registrations"
  ON registrations
  FOR SELECT
  TO anon
  USING (true);