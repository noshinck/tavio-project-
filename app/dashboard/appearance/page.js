'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Check, Lock, Linkedin, Phone, Mail } from 'lucide-react';

const THEMES = [
  {
    id: 'dark',
    name: 'Dark',
    description: 'Ink black background with white text',
    bg: '#111111',
    text: '#FFFFFF',
    accent: '#2A5C45',
  },
  {
    id: 'light',
    name: 'Light',
    description: 'Cream background with dark text',
    bg: '#FAFAF8',
    text: '#111111',
    accent: '#2A5C45',
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'Forest green background with white text',
    bg: '#2A5C45',
    text: '#FFFFFF',
    accent: '#EAF2EE',
  },
];

export default function AppearancePage() {
  const [profile, setProfile] = useState(null);
  const [userData, setUserData] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('dark');
  const [accentColor, setAccentColor] = useState('#2A5C45');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch user data
      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
      
      setUserData(userData);

      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      if (profileData) {
        setProfile(profileData);
        setSelectedTheme(profileData.theme || 'dark');
        setAccentColor(profileData.cover_color || '#2A5C45');
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const handleThemeSelect = async (themeId) => {
    setSelectedTheme(themeId);
    setSaving(true);

    try {
      await supabase
        .from('profiles')
        .update({ theme: themeId, updated_at: new Date().toISOString() })
        .eq('id', profile.id);

      setProfile({ ...profile, theme: themeId });
      setMessage({ type: 'success', text: 'Theme updated!' });
      setTimeout(() => setMessage(null), 2000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update theme' });
    } finally {
      setSaving(false);
    }
  };

  const handleAccentColorChange = async (color) => {
    setAccentColor(color);
    
    if (userData?.plan !== 'pro' && userData?.plan !== 'business') return;

    try {
      await supabase
        .from('profiles')
        .update({ cover_color: color, updated_at: new Date().toISOString() })
        .eq('id', profile.id);

      setProfile({ ...profile, cover_color: color });
    } catch (error) {
      console.error('Failed to update accent color:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse font-display text-xl text-ink">Loading...</div>
      </div>
    );
  }

  const currentTheme = THEMES.find(t => t.id === selectedTheme) || THEMES[0];
  const isPro = userData?.plan === 'pro' || userData?.plan === 'business';

  return (
    <div>
      <h1 className="font-display text-2xl md:text-3xl text-ink mb-2">
        Appearance
      </h1>
      <p className="font-body-light text-slate mb-8">
        Choose your profile style
      </p>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${
          message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Theme Selection */}
        <div>
          <h2 className="font-display text-lg text-ink mb-4">Theme</h2>
          <div className="grid gap-4">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme.id)}
                disabled={saving}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedTheme === theme.id
                    ? 'border-tavio-green bg-tavio-green-pale'
                    : 'border-[rgba(0,0,0,0.09)] bg-white hover:border-tavio-green/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Theme Preview */}
                  <div
                    className="w-16 h-20 rounded-lg overflow-hidden flex-shrink-0"
                    style={{ backgroundColor: theme.bg }}
                  >
                    <div className="h-4" style={{ backgroundColor: theme.accent }}></div>
                    <div className="p-2">
                      <div className="w-4 h-4 rounded-full mx-auto mb-1" style={{ backgroundColor: theme.accent }}></div>
                      <div className="h-1 w-8 mx-auto rounded" style={{ backgroundColor: theme.text, opacity: 0.8 }}></div>
                      <div className="h-1 w-6 mx-auto rounded mt-0.5" style={{ backgroundColor: theme.text, opacity: 0.4 }}></div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm text-ink">{theme.name}</h3>
                      {selectedTheme === theme.id && (
                        <Check size={16} className="text-tavio-green" />
                      )}
                    </div>
                    <p className="font-body-light text-xs text-slate mt-1">
                      {theme.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Accent Color */}
          <div className="mt-8">
            <h2 className="font-display text-lg text-ink mb-4">Accent Color</h2>
            <div className={`p-6 rounded-lg border border-[rgba(0,0,0,0.09)] bg-white relative ${
              !isPro ? 'opacity-75' : ''
            }`}>
              {!isPro && (
                <div className="absolute inset-0 bg-white/80 rounded-lg flex flex-col items-center justify-center z-10">
                  <Lock size={24} className="text-slate mb-2" />
                  <p className="font-display text-sm text-ink mb-2">Pro Feature</p>
                  <a href="/pricing" className="font-body text-sm text-tavio-green hover:underline">
                    Upgrade to Pro →
                  </a>
                </div>
              )}
              <div className="flex items-center gap-4">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => handleAccentColorChange(e.target.value)}
                  disabled={!isPro}
                  className="w-12 h-12 rounded-lg cursor-pointer border-0"
                />
                <div>
                  <p className="font-body text-sm text-ink">Cover & Accent Color</p>
                  <p className="font-body-light text-xs text-slate">{accentColor}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                {['#2A5C45', '#1a365d', '#742a2a', '#744210', '#22543d', '#553c9a'].map((color) => (
                  <button
                    key={color}
                    onClick={() => handleAccentColorChange(color)}
                    disabled={!isPro}
                    className={`w-8 h-8 rounded-full border-2 ${
                      accentColor === color ? 'border-ink' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-8">
          <h2 className="font-display text-lg text-ink mb-4">Preview</h2>
          <div className="flex justify-center">
            {/* Phone Frame */}
            <div className="w-72 bg-ink rounded-[2.5rem] p-3 shadow-2xl">
              <div className="bg-ink rounded-[2rem] overflow-hidden">
                {/* Notch */}
                <div className="h-6 bg-ink flex items-center justify-center">
                  <div className="w-20 h-4 bg-black rounded-full"></div>
                </div>
                {/* Profile Content */}
                <div
                  className="min-h-[450px]"
                  style={{ backgroundColor: currentTheme.bg }}
                >
                  {/* Cover */}
                  <div className="h-20" style={{ backgroundColor: accentColor }}></div>
                  <div className="px-4 pb-6">
                    {/* Avatar */}
                    <div className="flex justify-center -mt-10 mb-3">
                      {userData?.avatar_url ? (
                        <img
                          src={userData.avatar_url}
                          alt="Avatar"
                          className="w-20 h-20 rounded-full border-4 object-cover"
                          style={{ borderColor: currentTheme.bg }}
                        />
                      ) : (
                        <div
                          className="w-20 h-20 rounded-full border-4 flex items-center justify-center"
                          style={{ 
                            backgroundColor: currentTheme.accent,
                            borderColor: currentTheme.bg
                          }}
                        >
                          <span className="font-display text-2xl" style={{ color: currentTheme.bg }}>
                            {userData?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                          </span>
                        </div>
                      )}
                    </div>
                    {/* Name */}
                    <h3
                      className="font-display text-xl text-center mb-1"
                      style={{ color: currentTheme.text }}
                    >
                      {userData?.full_name || 'Your Name'}
                    </h3>
                    <p
                      className="font-body-light text-sm text-center mb-4"
                      style={{ color: currentTheme.text, opacity: 0.6 }}
                    >
                      {profile?.job_title || 'Job Title'} {profile?.company && `at ${profile.company}`}
                    </p>
                    {/* Sample Links */}
                    <div className="space-y-2">
                      {[Linkedin, Phone, Mail].map((Icon, i) => (
                        <div
                          key={i}
                          className="w-full py-3 px-4 rounded-lg flex items-center gap-3"
                          style={{ 
                            backgroundColor: selectedTheme === 'light' 
                              ? 'rgba(0,0,0,0.05)' 
                              : 'rgba(255,255,255,0.1)'
                          }}
                        >
                          <Icon size={18} style={{ color: currentTheme.text }} />
                          <span
                            className="font-body text-sm"
                            style={{ color: currentTheme.text }}
                          >
                            {['LinkedIn', 'Call me', 'Email'][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
