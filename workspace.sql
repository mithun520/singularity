CREATE TABLE IF NOT EXISTS workspaces (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE policyname = 'Users govern own workspaces' AND tablename = 'workspaces'
  ) THEN
    CREATE POLICY "Users govern own workspaces" ON workspaces FOR ALL USING (auth.uid() = owner_id);
  END IF;
END
$$;

CREATE OR REPLACE FUNCTION create_new_workspace(workspace_name TEXT)
RETURNS UUID AS $$
DECLARE
  new_workspace_id UUID;
BEGIN
  INSERT INTO workspaces (owner_id, name)
  VALUES (auth.uid(), workspace_name)
  RETURNING id INTO new_workspace_id;

  RETURN new_workspace_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
