--===========================================================
-- 1. PROFILES & AUTHENTICATION HOOKS
--===========================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Establish Trigger Hook allowing Supabase / InsForge Auth module 
-- to automatically mirror generated tokens into our `public.profiles` system.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Clear previous mappings and execute on any Auth registrations.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

--===========================================================
-- 2. WORKSPACES
--===========================================================
CREATE TABLE IF NOT EXISTS public.workspaces (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Deploy the custom RPC target hit by `app/page.tsx` on valid verification hook.
CREATE OR REPLACE FUNCTION public.create_new_workspace(workspace_name TEXT)
RETURNS JSONB AS $$
DECLARE
  new_ws_id UUID;
BEGIN
  INSERT INTO public.workspaces (owner_id, name)
  VALUES (auth.uid(), workspace_name)
  RETURNING id INTO new_ws_id;
  
  RETURN jsonb_build_object('success', true, 'workspace_id', new_ws_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

--===========================================================
-- 3. AI MATRIX SESSIONS (CHAT / TELEMETRY)
--===========================================================
CREATE TABLE IF NOT EXISTS public.chat_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES public.chat_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  model TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

--===========================================================
-- 4. ANALYTICS (PAGE VIEWS)
--===========================================================
CREATE TABLE IF NOT EXISTS public.page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

--===========================================================
-- 5. ROW-LEVEL SECURITY / ISOLATION GUARDS
--===========================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

-- Allow authenticated tenants total read/write logic but strictly gated 
-- through their private auth token signature `auth.uid()`.
CREATE POLICY "Operators view profiles" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Operators map profiles" ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Gatekeeper workspaces" ON public.workspaces FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "Gatekeeper Sessions Analytics" ON public.chat_sessions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Gatekeeper Chat Matrix Arrays" ON public.messages FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.chat_sessions 
    WHERE id = messages.session_id AND user_id = auth.uid()
  )
);

CREATE POLICY "Generic Log Push" ON public.page_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Gatekeeper Analytics Read" ON public.page_views FOR SELECT USING (auth.uid() = user_id);
