'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { 
  LayoutDashboard, 
  User, 
  Link2, 
  Palette, 
  BarChart3, 
  CreditCard, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/links', label: 'Links', icon: Link2 },
  { href: '/dashboard/appearance', label: 'Appearance', icon: Palette },
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard/cards', label: 'Cards', icon: CreditCard },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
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
      
      // Fetch user data from our table
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (data) {
        setUserData(data);
      }
      
      setLoading(false);
    };
    
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const getPlanBadgeColor = (plan) => {
    switch (plan) {
      case 'pro': return 'bg-tavio-green text-white';
      case 'business': return 'bg-ink text-white';
      default: return 'bg-gray-200 text-gray-600';
    }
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
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:w-60 bg-cream border-r border-[rgba(0,0,0,0.09)]">
        {/* Logo */}
        <div className="p-6 border-b border-[rgba(0,0,0,0.09)]">
          <Link href="/" className="font-display text-xl text-ink">
            TAVIO<span className="text-tavio-green">.</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-tavio-green text-white'
                    : 'text-ink hover:bg-tavio-green-pale'
                }`}
              >
                <Icon size={20} />
                <span className="font-body text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-[rgba(0,0,0,0.09)]">
          <div className="flex items-center gap-3 mb-3">
            {userData?.avatar_url ? (
              <img
                src={userData.avatar_url}
                alt={userData.full_name}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-tavio-green-pale flex items-center justify-center">
                <span className="font-display text-sm text-tavio-green">
                  {userData?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                </span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm text-ink truncate">
                {userData?.full_name || 'User'}
              </p>
              <span className={`inline-block px-2 py-0.5 text-xs font-body rounded-full capitalize ${getPlanBadgeColor(userData?.plan)}`}>
                {userData?.plan || 'Free'}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 text-slate hover:text-ink transition-colors"
          >
            <LogOut size={18} />
            <span className="font-body text-sm">Log out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-cream border-b border-[rgba(0,0,0,0.09)]">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href="/" className="font-display text-lg text-ink">
            TAVIO<span className="text-tavio-green">.</span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-14 left-0 right-0 bg-cream border-b border-[rgba(0,0,0,0.09)] p-4 shadow-lg">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-tavio-green text-white'
                        : 'text-ink hover:bg-tavio-green-pale'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-body text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-[rgba(0,0,0,0.09)]">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 text-slate hover:text-ink transition-colors"
              >
                <LogOut size={18} />
                <span className="font-body text-sm">Log out</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.09)]">
        <div className="flex justify-around items-center h-16">
          {navItems.slice(0, 5).map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 ${
                  isActive ? 'text-tavio-green' : 'text-slate'
                }`}
              >
                <Icon size={20} />
                <span className="font-body text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="md:ml-60 pt-14 md:pt-0 pb-20 md:pb-0 min-h-screen">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
