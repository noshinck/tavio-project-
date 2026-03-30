'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, Smartphone, RefreshCw, BarChart3, Palette, Wifi, IndianRupee, Linkedin, Phone, Mail, Instagram, Twitter, ChevronRight, Star, Zap, Users, Shield, Globe } from 'lucide-react';

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="font-display text-xl md:text-2xl text-white">
            TAVIO<span className="text-[#2A5C45]">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
              How it works
            </Link>
            <Link href="#pricing" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
              Sign in
            </Link>
            <Link href="/shop" className="bg-white text-black font-display text-sm px-5 py-2.5 rounded-full hover:bg-gray-100 transition-all">
              Get your card
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5 py-4 px-4">
            <div className="flex flex-col gap-4">
              <Link href="#features" className="font-body text-sm text-gray-400 py-2">Features</Link>
              <Link href="#how-it-works" className="font-body text-sm text-gray-400 py-2">How it works</Link>
              <Link href="#pricing" className="font-body text-sm text-gray-400 py-2">Pricing</Link>
              <Link href="/login" className="font-body text-sm text-gray-400 py-2">Sign in</Link>
              <Link href="/shop" className="bg-white text-black font-display text-sm px-5 py-3 rounded-full text-center">
                Get your card
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section - Nexio Style
const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a] overflow-hidden pt-20">
      {/* Gradient Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A5C45]/40 via-[#2A5C45]/20 to-transparent blur-[100px] rounded-full"></div>
      </div>
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#2A5C45]/20 blur-[120px] rounded-full"></div>
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-emerald-500/10 blur-[100px] rounded-full"></div>
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0a0a0a_70%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 bg-[#2A5C45] rounded-full animate-pulse"></div>
            <span className="font-body text-sm text-gray-300">Simplify your networking</span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
            Share your identity
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2A5C45] via-emerald-400 to-[#2A5C45]">
              with one tap
            </span>
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            The premium NFC business card for India's professionals. No app needed. Just tap your card on any smartphone.
          </p>
          
          {/* CTA Button */}
          <Link 
            href="/shop" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/20 rounded-full font-display text-white hover:bg-white/20 transition-all backdrop-blur-sm group"
          >
            Get started
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Floating Dashboard Cards */}
        <div className="relative mt-16 mb-20">
          {/* Main Center Card */}
          <div className="relative max-w-md mx-auto">
            {/* Glow behind card */}
            <div className="absolute -inset-4 bg-gradient-to-t from-[#2A5C45]/50 to-transparent blur-2xl rounded-3xl"></div>
            
            {/* Arc/Ring Effect */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px]">
              <div className="absolute inset-0 border-[3px] border-[#2A5C45]/50 rounded-[100%] transform rotate-180" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}></div>
              <div className="absolute inset-4 border-[2px] border-[#2A5C45]/30 rounded-[100%] transform rotate-180" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}></div>
            </div>

            {/* Main Profile Card */}
            <div className="relative bg-[#111111] border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#2A5C45] flex items-center justify-center">
                    <span className="font-display text-xs text-white">T</span>
                  </div>
                  <span className="font-body text-sm text-gray-400">Your Profile</span>
                </div>
                <ChevronRight size={16} className="text-gray-500" />
              </div>
              
              <div className="text-center py-4">
                <p className="font-body text-xs text-gray-500 mb-1">Total Connections</p>
                <p className="font-display text-4xl text-white">2,847</p>
                <p className="font-body text-xs text-[#2A5C45] mt-2">+147 this month</p>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <Linkedin size={18} className="text-[#2A5C45] mx-auto mb-1" />
                  <p className="font-body text-xs text-gray-400">LinkedIn</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <Phone size={18} className="text-[#2A5C45] mx-auto mb-1" />
                  <p className="font-body text-xs text-gray-400">Call</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-center">
                  <Mail size={18} className="text-[#2A5C45] mx-auto mb-1" />
                  <p className="font-body text-xs text-gray-400">Email</p>
                </div>
              </div>
            </div>
          </div>

          {/* Left Floating Card */}
          <div className="absolute left-0 lg:left-20 top-10 hidden md:block animate-[float_4s_ease-in-out_infinite]">
            <div className="bg-[#111111] border border-white/10 rounded-xl p-4 backdrop-blur-xl w-48 shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                </div>
                <span className="font-body text-xs text-gray-400">Recent Tap</span>
              </div>
              <p className="font-display text-sm text-white">Priya from Google</p>
              <p className="font-body text-xs text-gray-500 mt-1">2 minutes ago</p>
            </div>
          </div>

          {/* Right Floating Card */}
          <div className="absolute right-0 lg:right-20 top-20 hidden md:block animate-[float_4s_ease-in-out_infinite_0.5s]">
            <div className="bg-[#111111] border border-white/10 rounded-xl p-4 backdrop-blur-xl w-52 shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#2A5C45]/20 flex items-center justify-center">
                    <BarChart3 size={12} className="text-[#2A5C45]" />
                  </div>
                  <span className="font-body text-xs text-gray-400">Analytics</span>
                </div>
                <ChevronRight size={14} className="text-gray-500" />
              </div>
              <p className="font-display text-2xl text-white">847</p>
              <p className="font-body text-xs text-gray-500">Taps this week</p>
              <div className="flex gap-1 mt-2">
                {[40, 65, 45, 80, 60, 90, 70].map((h, i) => (
                  <div key={i} className="flex-1 bg-[#2A5C45]/30 rounded-sm" style={{ height: `${h * 0.4}px` }}>
                    <div className="w-full bg-[#2A5C45] rounded-sm" style={{ height: `${h}%` }}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="text-center pb-20">
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20"></div>
            <span className="font-body text-sm text-gray-500">Trusted by 10,000+ professionals</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20"></div>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {['Google', 'Cashfree', 'Flipkart', 'Swiggy', 'Razorpay', 'Zerodha', 'PhonePe'].map((company, i) => (
              <div key={i} className="px-4 py-2 rounded-full border border-white/5 bg-white/5">
                <span className="font-display text-sm text-gray-400">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Get your card',
      description: 'Order your premium NFC card online. Delivered anywhere in India within 3-5 days.',
      icon: '📦'
    },
    {
      number: '02',
      title: 'Setup in 2 minutes',
      description: 'Scan the QR code, add your links, customize your profile. It\'s that simple.',
      icon: '⚡'
    },
    {
      number: '03',
      title: 'Tap & connect',
      description: 'Just tap your card on any smartphone. Your profile opens instantly — no app needed.',
      icon: '🚀'
    }
  ];

  return (
    <section id="how-it-works" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#2A5C45]/10 blur-[150px] rounded-full"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="font-body text-sm text-gray-300">Our workflow</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            How our platform
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2A5C45] to-emerald-400">
              makes networking easier
            </span>
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group relative bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-[#2A5C45]/50 transition-all duration-300"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#2A5C45]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-5xl text-white/10 group-hover:text-[#2A5C45]/30 transition-colors">
                    {step.number}
                  </span>
                  <span className="text-3xl">{step.icon}</span>
                </div>
                <h3 className="font-display text-xl text-white mb-3">{step.title}</h3>
                <p className="font-body text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: Smartphone,
      title: 'No app required',
      description: 'Works on any smartphone with NFC. iOS, Android — doesn\'t matter.',
    },
    {
      icon: RefreshCw,
      title: 'Always updated',
      description: 'Change your details anytime. Your card never becomes outdated.',
    },
    {
      icon: BarChart3,
      title: 'Smart analytics',
      description: 'Track every tap. Know when and where your card was used.',
    },
    {
      icon: Palette,
      title: 'Premium themes',
      description: 'Choose from dark, light, or forest themes. Make it yours.',
    },
    {
      icon: Shield,
      title: 'Privacy first',
      description: 'You control what you share. Hide or show links anytime.',
    },
    {
      icon: Globe,
      title: 'Works offline',
      description: 'Receiver doesn\'t need internet. Profile loads from cache.',
    },
  ];

  return (
    <section id="features" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2A5C45]/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 blur-[120px] rounded-full"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="font-body text-sm text-gray-300">Features</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Everything you need
          </h2>
          <p className="font-body text-lg text-gray-400">
            Nothing you don't. Designed for Indian professionals.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group bg-gradient-to-b from-white/5 to-transparent border border-white/5 rounded-2xl p-8 hover:border-[#2A5C45]/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2A5C45]/20 flex items-center justify-center mb-5 group-hover:bg-[#2A5C45]/30 transition-colors">
                <feature.icon size={22} className="text-[#2A5C45]" />
              </div>
              <h3 className="font-display text-lg text-white mb-2">{feature.title}</h3>
              <p className="font-body text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "At the Google Developer Summit, I tapped my Tavio card 47 times. Every single connection saved.",
      author: "Priya Sharma",
      role: "Engineering Manager",
      company: "Google",
      rating: 5
    },
    {
      quote: "Our sales team's follow-up rate increased 3x after switching to Tavio. It's a game-changer.",
      author: "Rahul Mehta",
      role: "Head of Sales",
      company: "Cashfree",
      rating: 5
    },
    {
      quote: "Finally, a product that understands Indian professionals. Simple pricing, brilliant execution.",
      author: "Sneha Iyer",
      role: "Founder",
      company: "TechStartup",
      rating: 5
    }
  ];

  return (
    <section className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2A5C45]/5 via-transparent to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="font-body text-sm text-gray-300">Testimonials</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white">
            Loved by professionals
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-[#2A5C45]/30 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#2A5C45] text-[#2A5C45]" />
                ))}
              </div>
              
              <p className="font-body text-gray-300 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2A5C45] flex items-center justify-center">
                  <span className="font-display text-sm text-white">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-display text-sm text-white">{testimonial.author}</p>
                  <p className="font-body text-xs text-gray-500">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const plans = [
    {
      name: 'Starter',
      price: '599',
      period: 'one-time',
      description: 'Perfect for getting started',
      features: ['1 Premium NFC card', 'Unlimited profile updates', 'Basic analytics', 'All 3 themes', 'QR code backup'],
      highlighted: false
    },
    {
      name: 'Pro',
      price: '199',
      period: '/month',
      description: 'For power networkers',
      features: ['Everything in Starter', 'Advanced analytics', 'Custom accent colors', 'Remove Tavio branding', 'Priority support', 'Export contacts'],
      highlighted: true,
      badge: 'Most Popular'
    },
    {
      name: 'Team',
      price: '499',
      period: '/month',
      description: 'For growing teams',
      features: ['Everything in Pro', 'Up to 10 team members', 'Team dashboard', 'Custom branding', 'Dedicated support', 'API access'],
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2A5C45]/10 blur-[150px] rounded-full"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="font-body text-sm text-gray-300">Pricing</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="font-body text-lg text-gray-400">
            No hidden fees. No subscription traps.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-8 transition-all ${
                plan.highlighted 
                  ? 'bg-gradient-to-b from-[#2A5C45]/30 to-[#2A5C45]/10 border-2 border-[#2A5C45]/50' 
                  : 'bg-[#111111] border border-white/5 hover:border-white/10'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-[#2A5C45] text-white font-display text-xs rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}
              
              <h3 className="font-display text-xl text-white mb-2">{plan.name}</h3>
              <p className="font-body text-sm text-gray-400 mb-4">{plan.description}</p>
              
              <div className="mb-6">
                <span className="font-display text-4xl text-white">₹{plan.price}</span>
                <span className="font-body text-sm text-gray-400">{plan.period}</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 font-body text-sm text-gray-300">
                    <div className="w-4 h-4 rounded-full bg-[#2A5C45]/20 flex items-center justify-center">
                      <span className="text-[#2A5C45] text-xs">✓</span>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link
                href="/shop"
                className={`block w-full py-3 rounded-full font-display text-sm text-center transition-all ${
                  plan.highlighted
                    ? 'bg-[#2A5C45] text-white hover:bg-[#3D7A5E]'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                Get started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#2A5C45]/20 via-emerald-500/10 to-[#2A5C45]/20 blur-[100px] rounded-full"></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2A5C45]/30 bg-[#2A5C45]/10 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2A5C45] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2A5C45]"></span>
          </span>
          <span className="font-body text-sm text-[#2A5C45]">Free shipping on all orders</span>
        </div>
        
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-6">
          Ready to upgrade your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2A5C45] to-emerald-400">
            networking game?
          </span>
        </h2>
        
        <p className="font-body text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
          Join 10,000+ professionals who've made the switch. Your next meaningful connection is one tap away.
        </p>
        
        <Link
          href="/shop"
          className="inline-flex items-center gap-3 bg-white text-black font-display px-10 py-4 rounded-full text-lg hover:bg-gray-100 transition-all group"
        >
          Get your Tavio card
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
        
        <p className="font-body text-sm text-gray-500 mt-6">
          Starting at ₹599 · Delivered in 3-5 days · 30-day money-back guarantee
        </p>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-2xl text-white inline-block mb-4">
              TAVIO<span className="text-[#2A5C45]">.</span>
            </Link>
            <p className="font-body text-gray-400 max-w-sm mb-6">
              India's premium NFC business card. One tap to share your professional identity.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#2A5C45]/20 hover:border-[#2A5C45]/30 transition-all">
                  <Icon size={18} className="text-gray-400" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-sm text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {['Features', 'Pricing', 'How it works', 'Business'].map((item, i) => (
                <li key={i}>
                  <Link href="#" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-sm text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {['About', 'Contact', 'Privacy', 'Terms'].map((item, i) => (
                <li key={i}>
                  <Link href="#" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-gray-500">
            © 2025 Tavio. Made with 💚 in India
          </p>
          <p className="font-body text-xs text-gray-600">
            Tavio is not affiliated with Apple, Google, or any smartphone manufacturer.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Keyframes for animations
const styles = `
  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
`;

// Main Page Component
export default function Home() {
  return (
    <>
      <style jsx global>{styles}</style>
      <main className="bg-[#0a0a0a]">
        <Navigation />
        <HeroSection />
        <HowItWorksSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}
