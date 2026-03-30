'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { TrendingUp, Eye, CheckCircle, Zap, Edit, Plus, Share2, Linkedin, Phone, Mail } from 'lucide-react';

export default function DashboardHome() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [cards, setCards] = useState([]);
  const [stats, setStats] = useState({
    totalTaps: 0,
    weeklyTaps: 0,
    profileViews: 0,
    completion: 0,
  });
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      // Fetch user profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      setProfile(profileData);

      // Fetch user's cards
      const { data: cardsData } = await supabase
        .from('cards')
        .select('*')
        .eq('user_id', user.id);
      
      setCards(cardsData || []);

      // Get all card UIDs for this user
      const cardUids = cardsData?.map(c => c.card_uid) || [];

      // Fetch total taps
      if (cardUids.length > 0) {
        const { count: totalTaps } = await supabase
          .from('card_scans')
          .select('*', { count: 'exact', head: true })
          .in('card_uid', cardUids);

        // Fetch weekly taps
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const { count: weeklyTaps } = await supabase
          .from('card_scans')
          .select('*', { count: 'exact', head: true })
          .in('card_uid', cardUids)
          .gte('scanned_at', weekAgo.toISOString());

        // Calculate profile completion
        let completion = 0;
        if (profileData) {
          const fields = ['bio', 'job_title', 'company', 'location'];
          const filledFields = fields.filter(f => profileData[f] && profileData[f].length > 0);
          completion = Math.round((filledFields.length / fields.length) * 100);
        }

        setStats({
          totalTaps: totalTaps || 0,
          weeklyTaps: weeklyTaps || 0,
          profileViews: totalTaps || 0,
          completion,
        });
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const handleShare = async () => {
    const card = cards.find(c => c.status === 'active');
    if (card) {
      const url = `${window.location.origin}/c/${card.card_uid}`;
      if (navigator.share) {
        await navigator.share({ title: 'My Tavio Profile', url });
      } else {
        await navigator.clipboard.writeText(url);
        alert('Profile link copied to clipboard!');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse font-display text-xl text-ink">
          Loading...
        </div>
      </div>
    );
  }

  const activeCard = cards.find(c => c.status === 'active');

  return (
    <div>
      <h1 className="font-display text-2xl md:text-3xl text-ink mb-6">
        Dashboard
      </h1>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">Total Taps</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.totalTaps}</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">This Week</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.weeklyTaps}</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <Eye size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">Profile Views</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.profileViews}</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">Completion</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.completion}%</p>
        </div>
      </div>

      {/* Card Preview */}
      {activeCard && profile && (
        <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow mb-8">
          <h2 className="font-display text-lg text-ink mb-4">Your Card Preview</h2>
          <div className="flex justify-center">
            <div className="w-64">
              <div className={`rounded-2xl overflow-hidden ${
                profile.theme === 'light' ? 'bg-cream' : 
                profile.theme === 'forest' ? 'bg-tavio-green' : 'bg-ink'
              }`}>
                {/* Cover */}
                <div className="h-12" style={{ backgroundColor: profile.cover_color || '#2A5C45' }}></div>
                <div className="px-4 pb-4">
                  {/* Avatar */}
                  <div className="flex justify-center -mt-6 mb-2">
                    <div className="w-12 h-12 rounded-full bg-tavio-green-pale border-2 flex items-center justify-center"
                      style={{ borderColor: profile.theme === 'light' ? '#FAFAF8' : '#111111' }}>
                      <span className="font-display text-sm text-tavio-green">
                        {profile.job_title?.charAt(0) || 'T'}
                      </span>
                    </div>
                  </div>
                  <p className={`font-display text-sm text-center mb-0.5 ${
                    profile.theme === 'light' ? 'text-ink' : 'text-white'
                  }`}>
                    {profile.job_title || 'Your Name'}
                  </p>
                  <p className={`font-body-light text-xs text-center mb-2 ${
                    profile.theme === 'light' ? 'text-slate' : 'text-gray-400'
                  }`}>
                    {profile.company || 'Company'}
                  </p>
                  {/* Mini links */}
                  <div className="space-y-1">
                    {[Linkedin, Phone, Mail].map((Icon, i) => (
                      <div key={i} className={`w-full py-1.5 rounded flex items-center justify-center ${
                        profile.theme === 'light' ? 'bg-gray-100' : 'bg-white/10'
                      }`}>
                        <Icon size={12} className={profile.theme === 'light' ? 'text-ink' : 'text-white'} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link
              href={`/c/${activeCard.card_uid}`}
              target="_blank"
              className="font-body text-sm text-tavio-green hover:underline"
            >
              View full profile →
            </Link>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
        <h2 className="font-display text-lg text-ink mb-4">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-3">
          <Link
            href="/dashboard/profile"
            className="flex flex-col items-center gap-2 p-4 rounded-lg bg-tavio-green-pale hover:bg-tavio-green hover:text-white transition-colors group"
          >
            <Edit size={24} className="text-tavio-green group-hover:text-white" />
            <span className="font-body text-sm text-center">Edit Profile</span>
          </Link>
          <Link
            href="/dashboard/links"
            className="flex flex-col items-center gap-2 p-4 rounded-lg bg-tavio-green-pale hover:bg-tavio-green hover:text-white transition-colors group"
          >
            <Plus size={24} className="text-tavio-green group-hover:text-white" />
            <span className="font-body text-sm text-center">Add Link</span>
          </Link>
          <button
            onClick={handleShare}
            disabled={!activeCard}
            className="flex flex-col items-center gap-2 p-4 rounded-lg bg-tavio-green-pale hover:bg-tavio-green hover:text-white transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Share2 size={24} className="text-tavio-green group-hover:text-white" />
            <span className="font-body text-sm text-center">Share Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
