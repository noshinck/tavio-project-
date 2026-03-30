'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Linkedin, Phone, Mail, Instagram, Twitter, Globe, Youtube, MessageCircle, Download, ExternalLink, MapPin, Briefcase } from 'lucide-react';

// Mock data for demo - will be replaced with Supabase
const MOCK_PROFILES = {
  'demo': {
    id: 'demo',
    status: 'active',
    user: {
      full_name: 'Arjun Kumar',
      avatar_url: null,
    },
    profile: {
      bio: 'Building the future of payments in India. Love connecting with fellow tech enthusiasts!',
      job_title: 'Product Manager',
      company: 'Cashfree',
      location: 'Bangalore, India',
      cover_color: '#2A5C45',
      theme: 'dark',
      is_public: true,
    },
    links: [
      { platform: 'linkedin', value: 'https://linkedin.com/in/arjunkumar', label: 'Connect on LinkedIn', is_active: true },
      { platform: 'phone', value: '+919876543210', label: 'Call me', is_active: true },
      { platform: 'email', value: 'arjun@example.com', label: 'Email me', is_active: true },
      { platform: 'instagram', value: 'arjun.k', label: 'Follow on Instagram', is_active: true },
      { platform: 'twitter', value: 'arjuntech', label: 'Twitter', is_active: true },
    ]
  },
  'priya': {
    id: 'priya',
    status: 'active',
    user: {
      full_name: 'Priya Sharma',
      avatar_url: null,
    },
    profile: {
      bio: 'Engineering Manager passionate about building scalable systems and great teams.',
      job_title: 'Engineering Manager',
      company: 'Google',
      location: 'Hyderabad, India',
      cover_color: '#2A5C45',
      theme: 'dark',
      is_public: true,
    },
    links: [
      { platform: 'linkedin', value: 'https://linkedin.com/in/priyasharma', label: 'LinkedIn', is_active: true },
      { platform: 'email', value: 'priya@google.com', label: 'Work Email', is_active: true },
      { platform: 'twitter', value: 'priyatech', label: 'Twitter', is_active: true },
    ]
  }
};

const platformIcons = {
  linkedin: Linkedin,
  phone: Phone,
  email: Mail,
  instagram: Instagram,
  twitter: Twitter,
  website: Globe,
  youtube: Youtube,
  whatsapp: MessageCircle,
};

const getLinkHref = (platform, value) => {
  switch (platform) {
    case 'phone':
      return `tel:${value}`;
    case 'email':
      return `mailto:${value}`;
    case 'whatsapp':
      return `https://wa.me/${value.replace(/[^0-9]/g, '')}`;
    case 'instagram':
      return value.startsWith('http') ? value : `https://instagram.com/${value}`;
    case 'twitter':
      return value.startsWith('http') ? value : `https://twitter.com/${value}`;
    case 'linkedin':
      return value.startsWith('http') ? value : `https://linkedin.com/in/${value}`;
    case 'youtube':
      return value.startsWith('http') ? value : `https://youtube.com/${value}`;
    default:
      return value.startsWith('http') ? value : `https://${value}`;
  }
};

const getInitials = (name) => {
  if (!name) return 'T';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

// Generate vCard data
const generateVCard = (profile) => {
  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${profile.user.full_name || ''}
TITLE:${profile.profile.job_title || ''}
ORG:${profile.profile.company || ''}
${profile.links.find(l => l.platform === 'email')?.value ? `EMAIL:${profile.links.find(l => l.platform === 'email').value}` : ''}
${profile.links.find(l => l.platform === 'phone')?.value ? `TEL:${profile.links.find(l => l.platform === 'phone').value}` : ''}
NOTE:${profile.profile.bio || ''}
END:VCARD`;
  return vcard;
};

const downloadVCard = (profile) => {
  const vcard = generateVCard(profile);
  const blob = new Blob([vcard], { type: 'text/vcard' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.user.full_name || 'contact'}.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

export default function ProfilePage() {
  const params = useParams();
  const cardId = params.cardId;
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // For demo, use mock data
        // In production, this will fetch from API
        const mockProfile = MOCK_PROFILES[cardId];
        
        if (mockProfile) {
          setProfileData(mockProfile);
          // Log scan (would be API call in production)
          console.log('Card scan logged:', cardId);
        } else {
          // Try fetching from API
          const response = await fetch(`/api/cards/${cardId}`);
          const data = await response.json();
          
          if (data.error) {
            setError(data.error);
          } else {
            setProfileData(data);
          }
        }
      } catch (err) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [cardId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center">
        <div className="animate-pulse">
          <div className="font-display text-2xl text-white">
            TAVIO<span className="text-tavio-green">.</span>
          </div>
        </div>
      </div>
    );
  }

  if (error === 'Card not found') {
    return (
      <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center px-4">
        <h1 className="font-display text-3xl text-white mb-4">Card not found</h1>
        <p className="font-body-light text-gray-400 text-center mb-8">
          This card doesn't exist or has been deactivated.
        </p>
        <Link href="/" className="btn-primary">
          Get your own Tavio card
        </Link>
      </div>
    );
  }

  if (error === 'Unclaimed card') {
    // Redirect to setup - in production this would be a proper redirect
    return (
      <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center px-4">
        <h1 className="font-display text-3xl text-white mb-4">Set up your card</h1>
        <p className="font-body-light text-gray-400 text-center mb-8">
          This card hasn't been activated yet.
        </p>
        <Link href={`/setup?card=${cardId}`} className="btn-primary">
          Activate this card
        </Link>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center px-4">
        <h1 className="font-display text-3xl text-white mb-4">Something went wrong</h1>
        <p className="font-body-light text-gray-400 text-center mb-8">
          Please try again later.
        </p>
      </div>
    );
  }

  const { user, profile, links } = profileData;
  const activeLinks = links.filter(l => l.is_active);
  const themeClass = profile.theme === 'light' ? 'bg-cream text-ink' : 'bg-[#111111] text-white';

  return (
    <div className={`min-h-screen ${themeClass}`}>
      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-8 pb-32">
        {/* Cover Color Bar */}
        <div 
          className="h-24 rounded-lg mb-4"
          style={{ backgroundColor: profile.cover_color || '#2A5C45' }}
        ></div>

        {/* Avatar */}
        <div className="flex justify-center -mt-16 mb-4">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.full_name}
              className="w-24 h-24 rounded-full border-4 object-cover"
              style={{ borderColor: profile.theme === 'light' ? '#FAFAF8' : '#111111' }}
            />
          ) : (
            <div 
              className="w-24 h-24 rounded-full flex items-center justify-center border-4"
              style={{ 
                backgroundColor: '#EAF2EE',
                borderColor: profile.theme === 'light' ? '#FAFAF8' : '#111111'
              }}
            >
              <span className="font-display text-3xl text-tavio-green">
                {getInitials(user.full_name)}
              </span>
            </div>
          )}
        </div>

        {/* Name & Title */}
        <div className="text-center mb-6">
          <h1 className="font-display text-2xl mb-1">
            {user.full_name}
          </h1>
          <p className={`font-body-light ${profile.theme === 'light' ? 'text-slate' : 'text-gray-400'}`}>
            {profile.job_title}{profile.company && ` at ${profile.company}`}
          </p>
          {profile.location && (
            <p className={`font-body-light text-sm flex items-center justify-center gap-1 mt-2 ${profile.theme === 'light' ? 'text-slate' : 'text-gray-500'}`}>
              <MapPin size={14} />
              {profile.location}
            </p>
          )}
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className={`font-body text-center mb-8 ${profile.theme === 'light' ? 'text-ink' : 'text-gray-300'}`}>
            {profile.bio}
          </p>
        )}

        {/* Links */}
        <div className="space-y-3 mb-8">
          {activeLinks.map((link, index) => {
            const IconComponent = platformIcons[link.platform] || ExternalLink;
            return (
              <a
                key={index}
                href={getLinkHref(link.platform, link.value)}
                target={['phone', 'email'].includes(link.platform) ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className={`w-full p-4 rounded-lg flex items-center gap-4 transition-all ${
                  profile.theme === 'light'
                    ? 'bg-white border border-[rgba(0,0,0,0.09)] hover:border-tavio-green'
                    : 'bg-white/10 hover:bg-white/15'
                }`}
              >
                <IconComponent size={20} className={profile.theme === 'light' ? 'text-tavio-green' : 'text-white'} />
                <span className="font-body flex-1">
                  {link.label || link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}
                </span>
                <ExternalLink size={16} className={profile.theme === 'light' ? 'text-slate' : 'text-gray-500'} />
              </a>
            );
          })}
        </div>

        {/* Save Contact Button */}
        <button
          onClick={() => downloadVCard(profileData)}
          className="w-full bg-tavio-green text-white font-display py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-tavio-green-light transition-colors"
        >
          <Download size={20} />
          Save contact
        </button>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-tavio-green py-4 px-4">
        <Link 
          href="/shop"
          className="block max-w-md mx-auto text-center"
        >
          <span className="font-display text-white text-sm">
            Get your own Tavio card →
          </span>
        </Link>
      </div>
    </div>
  );
}
