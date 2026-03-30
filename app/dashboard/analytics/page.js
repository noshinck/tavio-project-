'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { TrendingUp, Eye, Calendar, Smartphone, MapPin } from 'lucide-react';

export default function AnalyticsPage() {
  const [cards, setCards] = useState([]);
  const [scans, setScans] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
  });
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch user's cards
      const { data: cardsData } = await supabase
        .from('cards')
        .select('*')
        .eq('user_id', user.id);
      
      setCards(cardsData || []);
      const cardUids = cardsData?.map(c => c.card_uid) || [];

      if (cardUids.length > 0) {
        // Fetch all scans
        const { data: scansData } = await supabase
          .from('card_scans')
          .select('*')
          .in('card_uid', cardUids)
          .order('scanned_at', { ascending: false })
          .limit(50);
        
        setScans(scansData || []);

        // Calculate stats
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const weekAgo = new Date(today);
        weekAgo.setDate(weekAgo.getDate() - 7);
        const monthAgo = new Date(today);
        monthAgo.setMonth(monthAgo.getMonth() - 1);

        // Total
        const { count: total } = await supabase
          .from('card_scans')
          .select('*', { count: 'exact', head: true })
          .in('card_uid', cardUids);

        // Today
        const { count: todayCount } = await supabase
          .from('card_scans')
          .select('*', { count: 'exact', head: true })
          .in('card_uid', cardUids)
          .gte('scanned_at', today.toISOString());

        // This week
        const { count: weekCount } = await supabase
          .from('card_scans')
          .select('*', { count: 'exact', head: true })
          .in('card_uid', cardUids)
          .gte('scanned_at', weekAgo.toISOString());

        // This month
        const { count: monthCount } = await supabase
          .from('card_scans')
          .select('*', { count: 'exact', head: true })
          .in('card_uid', cardUids)
          .gte('scanned_at', monthAgo.toISOString());

        setStats({
          total: total || 0,
          today: todayCount || 0,
          thisWeek: weekCount || 0,
          thisMonth: monthCount || 0,
        });
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getMethodIcon = (method) => {
    switch (method) {
      case 'nfc': return <Smartphone size={16} className="text-tavio-green" />;
      case 'qr': return <Eye size={16} className="text-blue-500" />;
      default: return <Eye size={16} className="text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse font-display text-xl text-ink">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl md:text-3xl text-ink mb-2">
        Analytics
      </h1>
      <p className="font-body-light text-slate mb-8">
        Track how your cards are performing
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">Total Taps</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.total}</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">Today</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.today}</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">This Week</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.thisWeek}</p>
        </div>

        <div className="bg-white p-5 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={18} className="text-tavio-green" />
            <span className="font-body text-sm text-slate">This Month</span>
          </div>
          <p className="font-display text-3xl text-ink">{stats.thisMonth}</p>
        </div>
      </div>

      {/* Recent Scans */}
      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
        <div className="p-4 border-b border-[rgba(0,0,0,0.09)]">
          <h2 className="font-display text-lg text-ink">Recent Taps</h2>
        </div>

        {scans.length === 0 ? (
          <div className="p-12 text-center">
            <TrendingUp size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="font-display text-lg text-ink mb-2">No taps yet</h3>
            <p className="font-body-light text-slate">
              Share your card to start seeing analytics
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[rgba(0,0,0,0.09)]">
            {scans.map((scan) => (
              <div key={scan.id} className="p-4 flex items-center gap-4">
                {/* Method Icon */}
                <div className="w-10 h-10 rounded-lg bg-tavio-green-pale flex items-center justify-center">
                  {getMethodIcon(scan.method)}
                </div>

                {/* Scan Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-ink">
                    Card tapped via {scan.method?.toUpperCase() || 'Direct'}
                  </p>
                  <p className="font-body-light text-xs text-slate">
                    {formatDate(scan.scanned_at)}
                  </p>
                </div>

                {/* Card UID */}
                <span className="font-body text-xs text-slate bg-gray-100 px-2 py-1 rounded">
                  {scan.card_uid}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
