-- =============================================
-- TAVIO Database Schema for Supabase
-- Run this in Supabase SQL Editor
-- =============================================

-- Enable UUID extension (usually already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- Table: users
-- =============================================
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    username VARCHAR(50) UNIQUE,
    avatar_url TEXT,
    plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'business')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- Table: cards
-- =============================================
CREATE TABLE IF NOT EXISTS public.cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    card_uid VARCHAR(20) UNIQUE NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'unclaimed' CHECK (status IN ('unclaimed', 'active', 'deactivated')),
    batch_id VARCHAR(50),
    claimed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_cards_card_uid ON public.cards(card_uid);
CREATE INDEX IF NOT EXISTS idx_cards_user_id ON public.cards(user_id);

-- =============================================
-- Table: profiles
-- =============================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    bio TEXT,
    job_title VARCHAR(100),
    company VARCHAR(100),
    location VARCHAR(100),
    cover_color VARCHAR(20) DEFAULT '#2A5C45',
    theme TEXT DEFAULT 'dark' CHECK (theme IN ('dark', 'light', 'forest')),
    is_public BOOLEAN DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);

-- =============================================
-- Table: profile_links
-- =============================================
CREATE TABLE IF NOT EXISTS public.profile_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL,
    value TEXT NOT NULL,
    label VARCHAR(100),
    display_order SMALLINT DEFAULT 0,
    is_active BOOLEAN DEFAULT true
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_profile_links_profile_id ON public.profile_links(profile_id);

-- =============================================
-- Table: card_scans
-- =============================================
CREATE TABLE IF NOT EXISTS public.card_scans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    card_uid VARCHAR(20) NOT NULL,
    scanned_at TIMESTAMPTZ DEFAULT now(),
    method TEXT DEFAULT 'direct' CHECK (method IN ('nfc', 'qr', 'direct')),
    country VARCHAR(2),
    device VARCHAR(100)
);

-- Index for analytics queries
CREATE INDEX IF NOT EXISTS idx_card_scans_card_uid ON public.card_scans(card_uid);
CREATE INDEX IF NOT EXISTS idx_card_scans_scanned_at ON public.card_scans(scanned_at DESC);

-- =============================================
-- Table: orders (for future use)
-- =============================================
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id),
    product TEXT CHECK (product IN ('pvc', 'metal', 'bulk')),
    quantity INTEGER DEFAULT 1,
    amount_inr INTEGER NOT NULL,
    razorpay_id VARCHAR(100),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- =============================================
-- Row Level Security (RLS) Policies
-- =============================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.card_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Users: Allow users to read/update their own data
CREATE POLICY "Users can read own data" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON public.users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Allow insert for authenticated users" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Public read for user profiles (for card viewing)
CREATE POLICY "Public can read users" ON public.users
    FOR SELECT USING (true);

-- Cards: Users can read their own cards, public can read active cards
CREATE POLICY "Users can read own cards" ON public.cards
    FOR SELECT USING (user_id = auth.uid() OR status = 'active');

CREATE POLICY "Allow card updates" ON public.cards
    FOR UPDATE USING (true);

CREATE POLICY "Allow card insert" ON public.cards
    FOR INSERT WITH CHECK (true);

-- Profiles: Public read for active profiles
CREATE POLICY "Public can read profiles" ON public.profiles
    FOR SELECT USING (is_public = true);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Allow profile insert" ON public.profiles
    FOR INSERT WITH CHECK (true);

-- Profile Links: Public read
CREATE POLICY "Public can read links" ON public.profile_links
    FOR SELECT USING (true);

CREATE POLICY "Allow link insert" ON public.profile_links
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow link update" ON public.profile_links
    FOR UPDATE USING (true);

CREATE POLICY "Allow link delete" ON public.profile_links
    FOR DELETE USING (true);

-- Card Scans: Public insert (for logging), users read their own
CREATE POLICY "Allow scan insert" ON public.card_scans
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Read scans for own cards" ON public.card_scans
    FOR SELECT USING (true);

-- Orders: Users can only see their own orders
CREATE POLICY "Users can read own orders" ON public.orders
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Allow order insert" ON public.orders
    FOR INSERT WITH CHECK (true);

-- =============================================
-- Demo Data (Optional)
-- =============================================

-- Insert a demo user
INSERT INTO public.users (id, email, full_name, plan)
VALUES (
    'demo-user-0001-0001-000000000001',
    'demo@tavio.in',
    'Arjun Kumar',
    'pro'
) ON CONFLICT (id) DO NOTHING;

-- Insert a demo profile
INSERT INTO public.profiles (id, user_id, bio, job_title, company, location, theme)
VALUES (
    'demo-prof-0001-0001-000000000001',
    'demo-user-0001-0001-000000000001',
    'Building the future of payments in India. Love connecting with fellow tech enthusiasts!',
    'Product Manager',
    'Cashfree',
    'Bangalore, India',
    'dark'
) ON CONFLICT (id) DO NOTHING;

-- Insert demo links
INSERT INTO public.profile_links (profile_id, platform, value, label, display_order) VALUES
    ('demo-prof-0001-0001-000000000001', 'linkedin', 'https://linkedin.com/in/arjunkumar', 'Connect on LinkedIn', 0),
    ('demo-prof-0001-0001-000000000001', 'phone', '+919876543210', 'Call me', 1),
    ('demo-prof-0001-0001-000000000001', 'email', 'arjun@example.com', 'Email me', 2),
    ('demo-prof-0001-0001-000000000001', 'instagram', 'arjun.k', 'Follow on Instagram', 3)
ON CONFLICT DO NOTHING;

-- Insert a demo card
INSERT INTO public.cards (id, card_uid, user_id, status, batch_id, claimed_at)
VALUES (
    'demo-card-0001-0001-000000000001',
    'demo',
    'demo-user-0001-0001-000000000001',
    'active',
    'demo-batch',
    now()
) ON CONFLICT (card_uid) DO NOTHING;
