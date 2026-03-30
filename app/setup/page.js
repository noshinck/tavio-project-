'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Check, Linkedin, Phone, Mail, Instagram, Twitter, Globe, Youtube, MessageCircle, Plus, X } from 'lucide-react';

const PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn URL', icon: Linkedin, placeholder: 'linkedin.com/in/yourname' },
  { id: 'phone', label: 'Phone Number', icon: Phone, placeholder: '+91 98765 43210' },
  { id: 'email', label: 'Email Address', icon: Mail, placeholder: 'you@example.com' },
  { id: 'instagram', label: 'Instagram Handle', icon: Instagram, placeholder: '@yourhandle' },
];

const EXTRA_PLATFORMS = [
  { id: 'twitter', label: 'Twitter/X Handle', icon: Twitter, placeholder: '@yourhandle' },
  { id: 'whatsapp', label: 'WhatsApp Number', icon: MessageCircle, placeholder: '+91 98765 43210' },
  { id: 'website', label: 'Website URL', icon: Globe, placeholder: 'yourwebsite.com' },
  { id: 'youtube', label: 'YouTube Channel', icon: Youtube, placeholder: 'youtube.com/@channel' },
];

const THEMES = [
  { id: 'dark', name: 'Dark', bg: '#111111', text: '#FFFFFF', accent: '#2A5C45' },
  { id: 'light', name: 'Light', bg: '#FAFAF8', text: '#111111', accent: '#2A5C45' },
  { id: 'forest', name: 'Forest', bg: '#2A5C45', text: '#FFFFFF', accent: '#EAF2EE' },
];

function SetupContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const cardId = searchParams.get('card');
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showExtraLinks, setShowExtraLinks] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    jobTitle: '',
    company: '',
    location: '',
    bio: '',
    links: {},
    theme: 'dark',
  });

  const totalSteps = 5;

  // Validate card ID exists
  useEffect(() => {
    if (!cardId) {
      // For demo, allow access without card ID
      console.log('No card ID provided - demo mode');
    }
  }, [cardId]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLinkChange = (platform, value) => {
    setFormData(prev => ({
      ...prev,
      links: { ...prev.links, [platform]: value }
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleActivate = async () => {
    setIsLoading(true);
    try {
      // In production, this would call the API
      const response = await fetch('/api/cards/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId,
          ...formData,
        }),
      });

      if (response.ok) {
        // Redirect to the profile page
        router.push(`/c/${cardId || 'demo'}`);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Activation error:', error);
      // For demo, redirect anyway
      router.push(`/c/${cardId || 'demo'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'T';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // Progress bar
  const ProgressBar = () => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {[1, 2, 3, 4, 5].map((step) => (
        <div
          key={step}
          className={`w-2 h-2 rounded-full transition-all ${
            step <= currentStep ? 'bg-tavio-green w-3 h-3' : 'bg-gray-300'
          }`}
        />
      ))}
    </div>
  );

  // Step 1: Sign In (simplified for demo)
  const Step1 = () => (
    <div className="text-center">
      <h1 className="font-display text-3xl md:text-4xl text-ink mb-4">
        Welcome to Tavio<span className="text-tavio-green">.</span>
      </h1>
      <p className="font-body-light text-slate mb-8">
        It takes 2 minutes to set up your card
      </p>
      
      <button
        onClick={handleNext}
        className="w-full bg-ink text-white font-display py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-800 transition-colors mb-4"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continue with Google
      </button>
      
      <p className="font-body text-sm text-slate">
        By continuing, you agree to our Terms and Privacy Policy
      </p>
    </div>
  );

  // Step 2: Your Details
  const Step2 = () => (
    <div>
      <h2 className="font-display text-2xl md:text-3xl text-ink text-center mb-8">
        Your details
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="font-body text-sm text-ink mb-2 block">Full Name *</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            placeholder="Arjun Kumar"
            className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
          />
        </div>
        
        <div>
          <label className="font-body text-sm text-ink mb-2 block">Job Title</label>
          <input
            type="text"
            value={formData.jobTitle}
            onChange={(e) => handleInputChange('jobTitle', e.target.value)}
            placeholder="Product Manager"
            className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
          />
        </div>
        
        <div>
          <label className="font-body text-sm text-ink mb-2 block">Company</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => handleInputChange('company', e.target.value)}
            placeholder="Cashfree"
            className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
          />
        </div>
        
        <div>
          <label className="font-body text-sm text-ink mb-2 block">Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            placeholder="Bangalore, India"
            className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
          />
        </div>
        
        <div>
          <label className="font-body text-sm text-ink mb-2 block">Short Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            placeholder="Tell people a bit about yourself..."
            rows={3}
            className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green resize-none"
          />
        </div>
      </div>
    </div>
  );

  // Step 3: Your Links
  const Step3 = () => (
    <div>
      <h2 className="font-display text-2xl md:text-3xl text-ink text-center mb-8">
        Your links
      </h2>
      
      <div className="space-y-4">
        {PLATFORMS.map((platform) => {
          const Icon = platform.icon;
          return (
            <div key={platform.id}>
              <label className="font-body text-sm text-ink mb-2 flex items-center gap-2">
                <Icon size={16} className="text-tavio-green" />
                {platform.label}
              </label>
              <input
                type="text"
                value={formData.links[platform.id] || ''}
                onChange={(e) => handleLinkChange(platform.id, e.target.value)}
                placeholder={platform.placeholder}
                className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
              />
            </div>
          );
        })}
        
        {!showExtraLinks ? (
          <button
            onClick={() => setShowExtraLinks(true)}
            className="w-full py-3 border border-dashed border-[rgba(0,0,0,0.2)] rounded-lg font-body text-slate flex items-center justify-center gap-2 hover:border-tavio-green hover:text-tavio-green transition-colors"
          >
            <Plus size={16} />
            Add more links
          </button>
        ) : (
          <>
            <div className="border-t border-[rgba(0,0,0,0.09)] my-6"></div>
            {EXTRA_PLATFORMS.map((platform) => {
              const Icon = platform.icon;
              return (
                <div key={platform.id}>
                  <label className="font-body text-sm text-ink mb-2 flex items-center gap-2">
                    <Icon size={16} className="text-tavio-green" />
                    {platform.label}
                  </label>
                  <input
                    type="text"
                    value={formData.links[platform.id] || ''}
                    onChange={(e) => handleLinkChange(platform.id, e.target.value)}
                    placeholder={platform.placeholder}
                    className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                  />
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );

  // Step 4: Choose Theme
  const Step4 = () => (
    <div>
      <h2 className="font-display text-2xl md:text-3xl text-ink text-center mb-8">
        Choose your theme
      </h2>
      
      <div className="grid grid-cols-3 gap-4">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            onClick={() => handleInputChange('theme', theme.id)}
            className={`aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
              formData.theme === theme.id
                ? 'border-tavio-green scale-105'
                : 'border-transparent'
            }`}
          >
            <div
              className="h-full flex flex-col items-center justify-center p-4"
              style={{ backgroundColor: theme.bg }}
            >
              {/* Mini avatar */}
              <div
                className="w-10 h-10 rounded-full mb-2 flex items-center justify-center text-sm font-display"
                style={{ backgroundColor: theme.accent, color: theme.bg }}
              >
                {getInitials(formData.fullName)}
              </div>
              {/* Name placeholder */}
              <div
                className="w-12 h-2 rounded mb-1"
                style={{ backgroundColor: theme.text, opacity: 0.8 }}
              ></div>
              <div
                className="w-8 h-1.5 rounded"
                style={{ backgroundColor: theme.text, opacity: 0.4 }}
              ></div>
            </div>
            <div className="text-center py-2 bg-white">
              <span className="font-body text-sm text-ink">{theme.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  // Step 5: Preview & Activate
  const Step5 = () => {
    const selectedTheme = THEMES.find(t => t.id === formData.theme) || THEMES[0];
    const activeLinks = Object.entries(formData.links).filter(([_, value]) => value);
    
    return (
      <div>
        <h2 className="font-display text-2xl md:text-3xl text-ink text-center mb-8">
          Preview your card
        </h2>
        
        {/* Preview Card */}
        <div
          className="rounded-2xl overflow-hidden mb-8 max-w-sm mx-auto"
          style={{ backgroundColor: selectedTheme.bg }}
        >
          {/* Cover */}
          <div className="h-16 bg-tavio-green"></div>
          
          <div className="px-6 pb-6">
            {/* Avatar */}
            <div className="flex justify-center -mt-8 mb-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center font-display text-xl border-4"
                style={{ 
                  backgroundColor: '#EAF2EE',
                  borderColor: selectedTheme.bg,
                  color: '#2A5C45'
                }}
              >
                {getInitials(formData.fullName)}
              </div>
            </div>
            
            {/* Name */}
            <h3
              className="font-display text-xl text-center mb-1"
              style={{ color: selectedTheme.text }}
            >
              {formData.fullName || 'Your Name'}
            </h3>
            <p
              className="font-body-light text-sm text-center mb-4"
              style={{ color: selectedTheme.text, opacity: 0.6 }}
            >
              {formData.jobTitle}{formData.company && ` at ${formData.company}`}
            </p>
            
            {/* Sample links */}
            <div className="space-y-2">
              {activeLinks.slice(0, 3).map(([platform, _]) => {
                const platformData = [...PLATFORMS, ...EXTRA_PLATFORMS].find(p => p.id === platform);
                const Icon = platformData?.icon || Globe;
                return (
                  <div
                    key={platform}
                    className="w-full p-3 rounded-lg flex items-center gap-3"
                    style={{ 
                      backgroundColor: selectedTheme.id === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
                    }}
                  >
                    <Icon size={16} style={{ color: selectedTheme.text }} />
                    <span
                      className="font-body text-sm"
                      style={{ color: selectedTheme.text }}
                    >
                      {platformData?.label?.split(' ')[0] || platform}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        <p className="font-body text-sm text-slate text-center mb-6">
          Looking good! You can always edit your profile later.
        </p>
      </div>
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1 />;
      case 2:
        return <Step2 />;
      case 3:
        return <Step3 />;
      case 4:
        return <Step4 />;
      case 5:
        return <Step5 />;
      default:
        return <Step1 />;
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-xl text-ink inline-block">
            TAVIO<span className="text-tavio-green">.</span>
          </Link>
        </div>
        
        <ProgressBar />
        
        {/* Step Content */}
        <div className="mb-8">
          {renderStep()}
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex gap-4">
          {currentStep > 1 && (
            <button
              onClick={handleBack}
              className="flex-1 py-4 border border-[rgba(0,0,0,0.2)] rounded-lg font-display text-ink flex items-center justify-center gap-2 hover:bg-ink hover:text-white transition-colors"
            >
              <ArrowLeft size={16} />
              Back
            </button>
          )}
          
          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              disabled={currentStep === 2 && !formData.fullName}
              className="flex-1 bg-tavio-green text-white font-display py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-tavio-green-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleActivate}
              disabled={isLoading}
              className="flex-1 bg-tavio-green text-white font-display py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-tavio-green-light transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                'Activating...'
              ) : (
                <>
                  Activate my card
                  <Check size={16} />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SetupPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="font-display text-2xl text-ink">
          TAVIO<span className="text-tavio-green">.</span>
        </div>
      </div>
    }>
      <SetupContent />
    </Suspense>
  );
}
