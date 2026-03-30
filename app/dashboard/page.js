'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { User, CreditCard, BarChart3, Settings, LogOut, ExternalLink, Plus } from 'lucide-react';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }
      
      setUser(user);
      
      // Fetch user's profile from our table
      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (userData) {
        setProfile(userData);
      }
      
      // Fetch user's cards
      const { data: cardsData } = await supabase
        .from('cards')
        .select('*')
        .eq('user_id', user.id);
      
      if (cardsData) {
        setCards(cardsData);
      }
      
      setLoading(false);
    };
    
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="animate-pulse">
          <div className="font-display text-2xl text-ink">
            TAVIO<span className="text-tavio-green">.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-white border-b border-[rgba(0,0,0,0.09)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="font-display text-xl text-ink">
              TAVIO<span className="text-tavio-green">.</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="font-body text-sm text-slate hidden sm:inline">
                {profile?.email || user?.email}
              </span>
              <button
                onClick={handleLogout}
                className="p-2 text-slate hover:text-ink transition-colors"
                title="Log out"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-display text-3xl text-ink mb-2">
            Welcome{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}
          </h1>
          <p className="font-body-light text-slate">
            Manage your Tavio cards and profile
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
            <div className="flex items-center gap-3 mb-2">
              <CreditCard size={20} className="text-tavio-green" />
              <span className="font-body text-sm text-slate">Active Cards</span>
            </div>
            <p className="font-display text-3xl text-ink">{cards.filter(c => c.status === 'active').length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
            <div className="flex items-center gap-3 mb-2">
              <BarChart3 size={20} className="text-tavio-green" />
              <span className="font-body text-sm text-slate">Total Taps</span>
            </div>
            <p className="font-display text-3xl text-ink">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
            <div className="flex items-center gap-3 mb-2">
              <User size={20} className="text-tavio-green" />
              <span className="font-body text-sm text-slate">Profile Views</span>
            </div>
            <p className="font-display text-3xl text-ink">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
            <div className="flex items-center gap-3 mb-2">
              <Settings size={20} className="text-tavio-green" />
              <span className="font-body text-sm text-slate">Plan</span>
            </div>
            <p className="font-display text-xl text-ink capitalize">{profile?.plan || 'Free'}</p>
          </div>
        </div>

        {/* Cards Section */}
        <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="p-6 border-b border-[rgba(0,0,0,0.09)] flex items-center justify-between">
            <h2 className="font-display text-xl text-ink">Your Cards</h2>
            <Link
              href="/shop"
              className="font-body text-sm text-tavio-green hover:text-tavio-green-light flex items-center gap-1"
            >
              <Plus size={16} />
              Get a card
            </Link>
          </div>
          
          {cards.length === 0 ? (
            <div className="p-12 text-center">
              <CreditCard size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="font-display text-lg text-ink mb-2">No cards yet</h3>
              <p className="font-body-light text-slate mb-6">
                Get your first Tavio card to start networking smarter
              </p>
              <Link
                href="/shop"
                className="btn-primary inline-flex items-center gap-2"
              >
                Get your card
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[rgba(0,0,0,0.09)]">
              {cards.map((card) => (
                <div key={card.id} className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-tavio-green rounded flex items-center justify-center">
                      <span className="font-display text-xs text-white">NFC</span>
                    </div>
                    <div>
                      <p className="font-body text-ink">{card.card_uid}</p>
                      <p className="font-body-light text-sm text-slate capitalize">{card.status}</p>
                    </div>
                  </div>
                  <Link
                    href={`/c/${card.card_uid}`}
                    className="text-tavio-green hover:text-tavio-green-light"
                    target="_blank"
                  >
                    <ExternalLink size={18} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <Link
            href="/dashboard/profile"
            className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow hover:border-tavio-green transition-colors group"
          >
            <User size={24} className="text-tavio-green mb-3" />
            <h3 className="font-display text-lg text-ink mb-1">Edit Profile</h3>
            <p className="font-body-light text-sm text-slate">Update your details</p>
          </Link>
          <Link
            href="/dashboard/links"
            className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow hover:border-tavio-green transition-colors group"
          >
            <ExternalLink size={24} className="text-tavio-green mb-3" />
            <h3 className="font-display text-lg text-ink mb-1">Manage Links</h3>
            <p className="font-body-light text-sm text-slate">Add or edit your links</p>
          </Link>
          <Link
            href="/dashboard/analytics"
            className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow hover:border-tavio-green transition-colors group"
          >
            <BarChart3 size={24} className="text-tavio-green mb-3" />
            <h3 className="font-display text-lg text-ink mb-1">Analytics</h3>
            <p className="font-body-light text-sm text-slate">See your tap stats</p>
          </Link>
          <Link
            href="/dashboard/settings"
            className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow hover:border-tavio-green transition-colors group"
          >
            <Settings size={24} className="text-tavio-green mb-3" />
            <h3 className="font-display text-lg text-ink mb-1">Settings</h3>
            <p className="font-body-light text-sm text-slate">Account settings</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
