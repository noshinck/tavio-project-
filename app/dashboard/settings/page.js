'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { User, Mail, Shield, Trash2, LogOut, Crown } from 'lucide-react';

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
      
      setUserData(userData);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.prompt(
      'This action cannot be undone. Type "DELETE" to confirm account deletion:'
    );
    
    if (confirmed !== 'DELETE') return;

    setDeleting(true);

    try {
      // Delete user's data (cascade should handle most of it)
      await supabase.from('users').delete().eq('id', user.id);
      
      // Sign out
      await supabase.auth.signOut();
      
      router.push('/');
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete account. Please contact support.');
      setDeleting(false);
    }
  };

  const getPlanDetails = (plan) => {
    switch (plan) {
      case 'pro':
        return { name: 'Pro', price: '₹199/month', color: 'bg-tavio-green text-white' };
      case 'business':
        return { name: 'Business', price: '₹499/month', color: 'bg-ink text-white' };
      default:
        return { name: 'Free', price: '₹0/forever', color: 'bg-gray-200 text-gray-700' };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse font-display text-xl text-ink">Loading...</div>
      </div>
    );
  }

  const planDetails = getPlanDetails(userData?.plan);

  return (
    <div>
      <h1 className="font-display text-2xl md:text-3xl text-ink mb-2">
        Settings
      </h1>
      <p className="font-body-light text-slate mb-8">
        Manage your account settings
      </p>

      <div className="space-y-6 max-w-2xl">
        {/* Account Info */}
        <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <h2 className="font-display text-lg text-ink mb-4 flex items-center gap-2">
            <User size={20} className="text-tavio-green" />
            Account
          </h2>
          <div className="space-y-4">
            <div>
              <label className="font-body text-sm text-slate">Name</label>
              <p className="font-body text-ink">{userData?.full_name || 'Not set'}</p>
            </div>
            <div>
              <label className="font-body text-sm text-slate">Email</label>
              <p className="font-body text-ink flex items-center gap-2">
                <Mail size={16} className="text-slate" />
                {userData?.email || user?.email}
              </p>
            </div>
            <div>
              <label className="font-body text-sm text-slate">Member since</label>
              <p className="font-body text-ink">
                {userData?.created_at 
                  ? new Date(userData.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })
                  : 'N/A'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <h2 className="font-display text-lg text-ink mb-4 flex items-center gap-2">
            <Crown size={20} className="text-tavio-green" />
            Subscription
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-3 py-1 rounded-full font-display text-sm ${planDetails.color}`}>
                  {planDetails.name}
                </span>
              </div>
              <p className="font-body-light text-slate">{planDetails.price}</p>
            </div>
            {userData?.plan === 'free' && (
              <a
                href="/pricing"
                className="bg-tavio-green text-white font-display px-4 py-2 rounded-lg hover:bg-tavio-green-light transition-colors"
              >
                Upgrade
              </a>
            )}
          </div>
          {userData?.plan !== 'free' && (
            <p className="font-body text-sm text-slate mt-4">
              To manage your subscription or cancel, please contact support.
            </p>
          )}
        </div>

        {/* Security */}
        <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
          <h2 className="font-display text-lg text-ink mb-4 flex items-center gap-2">
            <Shield size={20} className="text-tavio-green" />
            Security
          </h2>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-4 border border-[rgba(0,0,0,0.09)] rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <LogOut size={20} className="text-slate" />
              <div className="text-left">
                <p className="font-body text-ink">Log out</p>
                <p className="font-body-light text-sm text-slate">Sign out of your account</p>
              </div>
            </div>
          </button>
        </div>

        {/* Danger Zone */}
        <div className="bg-white p-6 rounded-lg border border-red-200 card-shadow">
          <h2 className="font-display text-lg text-red-600 mb-4 flex items-center gap-2">
            <Trash2 size={20} />
            Danger Zone
          </h2>
          <p className="font-body-light text-slate mb-4">
            Once you delete your account, there is no going back. All your data, cards, and profile will be permanently removed.
          </p>
          <button
            onClick={handleDeleteAccount}
            disabled={deleting}
            className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors font-display disabled:opacity-50"
          >
            <Trash2 size={18} />
            {deleting ? 'Deleting...' : 'Delete Account'}
          </button>
        </div>
      </div>
    </div>
  );
}
