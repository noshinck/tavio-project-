'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ArrowRight, Linkedin, Phone, Mail, ChevronRight, Star, Zap, BarChart3, Shield, Globe, Smartphone, RefreshCw, Wifi, Users } from 'lucide-react';

// ============================================
// GSAP Animation Hook
// ============================================
const useGsapAnimation = () => {
  useEffect(() => {
    const loadGsap = async () => {
      const gsap = (await import('gsap')).default;
      const ScrollTrigger = (await import('gsap/ScrollTrigger')).default;
      gsap.registerPlugin(ScrollTrigger);

      // Animate floating cards
      gsap.to('.float-card-1', {
        y: -15,
        duration: 2,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.to('.float-card-2', {
        y: 15,
        duration: 2.5,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        delay: 0.5,
      });

      gsap.to('.float-card-3', {
        y: -10,
        duration: 3,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1,
      });

      // Animate glow
      gsap.to('.glow-animate', {
        opacity: 0.6,
        scale: 1.1,
        duration: 3,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Scroll animations
      gsap.utils.toArray('.fade-up').forEach((element) => {
        gsap.fromTo(element, 
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    };

    loadGsap();
  }, []);
};

// ============================================
// Navigation Component
// ============================================
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-display text-2xl text-white">
            TAVIO<span className="text-[#E91E63]">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {['Features', 'Pricing', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="font-body text-sm text-gray-400 hover:text-white transition-colors duration-300"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
              Sign in
            </Link>
            <Link 
              href="/shop" 
              className="relative group px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 font-display text-sm text-white overflow-hidden transition-all duration-300 hover:border-white/40"
            >
              <span className="relative z-10">Get your card</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#E91E63]/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>

          <button className="md:hidden p-2 text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-6 border-t border-white/10"
          >
            <div className="flex flex-col gap-4">
              {['Features', 'Pricing', 'Contact'].map((item) => (
                <Link key={item} href={`#${item.toLowerCase()}`} className="font-body text-gray-400 py-2">
                  {item}
                </Link>
              ))}
              <Link href="/login" className="font-body text-gray-400 py-2">Sign in</Link>
              <Link href="/shop" className="bg-white/10 border border-white/20 rounded-full py-3 text-center font-display text-sm text-white">
                Get your card
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

// ============================================
// Glassmorphism Card Component
// ============================================
const GlassCard = ({ children, className = '', glow = false }) => (
  <div className={`relative ${className}`}>
    {glow && (
      <div className="absolute -inset-1 bg-gradient-to-r from-[#E91E63]/30 via-purple-500/30 to-[#E91E63]/30 rounded-2xl blur-xl opacity-50"></div>
    )}
    <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
      {children}
    </div>
  </div>
);

// ============================================
// Hero Section
// ============================================
const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* Gradient Background */}
      <div className="absolute inset-0">
        {/* Main pink/magenta glow */}
        <div className="glow-animate absolute top-1/4 left-1/2 -translate-x-1/2 w-[1200px] h-[800px]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#E91E63]/40 via-[#9C27B0]/30 to-transparent rounded-full blur-[150px]"></div>
        </div>
        
        {/* Left glow */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#E91E63]/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
        
        {/* Right subtle glow */}
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] translate-x-1/2"></div>
        
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }}></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute h-2 w-2 rounded-full bg-[#E91E63] opacity-75"></span>
              <span className="relative rounded-full h-2 w-2 bg-[#E91E63]"></span>
            </span>
            <span className="font-body text-sm text-gray-300">Simplify your networking</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-4xl mx-auto mb-6"
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight">
            Share your identity
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E91E63] via-[#FF4081] to-[#E91E63]">
              with Tavio
            </span>
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center font-body text-lg text-gray-400 max-w-2xl mx-auto mb-10"
        >
          The premium NFC business card for India's professionals. No app needed. 
          Just tap your card on any smartphone.
        </motion.p>

        {/* CTA Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center mb-20"
        >
          <Link 
            href="/shop" 
            className="group relative px-8 py-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/20 font-display text-white overflow-hidden transition-all duration-500 hover:border-[#E91E63]/50 hover:shadow-[0_0_40px_rgba(233,30,99,0.3)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get started
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#E91E63]/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </Link>
        </motion.div>

        {/* Floating Dashboard Cards with Arc */}
        <div className="relative mt-10 mb-32">
          {/* Pink Arc/Ring Effect */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[-80px] w-[700px] h-[350px] pointer-events-none">
            <div className="absolute inset-0">
              <svg viewBox="0 0 700 350" className="w-full h-full">
                <defs>
                  <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E91E63" stopOpacity="0" />
                    <stop offset="30%" stopColor="#E91E63" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#FF4081" stopOpacity="1" />
                    <stop offset="70%" stopColor="#E91E63" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#E91E63" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <ellipse cx="350" cy="350" rx="320" ry="280" fill="none" stroke="url(#arcGradient)" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
                <ellipse cx="350" cy="350" rx="290" ry="250" fill="none" stroke="url(#arcGradient)" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
              </svg>
            </div>
            {/* Glow under arc */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[#E91E63]/30 blur-[80px] rounded-full"></div>
          </div>

          {/* Main Center Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="float-card-1 relative z-20 max-w-sm mx-auto"
          >
            <GlassCard glow>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E91E63] to-purple-600 flex items-center justify-center">
                    <span className="font-display text-sm text-white">T</span>
                  </div>
                  <div>
                    <p className="font-body text-sm text-white">Total Connections</p>
                    <p className="font-body text-xs text-gray-500">This month</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-500 ml-auto" />
                </div>
                
                <div className="mb-6">
                  <p className="font-display text-4xl text-white mb-1">14,090,090<span className="text-2xl">.00</span></p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#E91E63]/20 text-[#E91E63] text-xs font-body">+24%</span>
                    <span className="text-gray-500 text-xs">vs last month</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-[#4CAF50] flex items-center justify-center">
                    <span className="text-white text-xs">M</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-body text-sm text-white">Mastercard</p>
                    <p className="font-body text-xs text-gray-500">**** 4532</p>
                  </div>
                  <p className="font-body text-sm text-white">$100,000.00</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Left Floating Card */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="float-card-2 absolute left-0 lg:left-20 top-10 hidden md:block z-10"
          >
            <GlassCard>
              <div className="p-4 w-56">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-[#E91E63]/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#E91E63]"></div>
                  </div>
                  <span className="font-body text-xs text-gray-400">Mastercard</span>
                </div>
                <p className="font-display text-lg text-white mb-1">$14,540.00</p>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-500 flex items-center justify-center">
                    <span className="text-[8px] text-white">✓</span>
                  </div>
                  <span className="font-body text-xs text-gray-500">Verified</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right Floating Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="float-card-3 absolute right-0 lg:right-20 top-5 hidden md:block z-10"
          >
            <GlassCard>
              <div className="p-4 w-60">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#E91E63]/20 flex items-center justify-center">
                      <BarChart3 size={12} className="text-[#E91E63]" />
                    </div>
                    <span className="font-body text-xs text-gray-400">Cashflow</span>
                  </div>
                  <ChevronRight size={14} className="text-gray-500" />
                </div>
                <p className="font-display text-2xl text-white mb-2">$1,570,090.00</p>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-[#E91E63] to-purple-500 rounded-full"></div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Trusted By Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-white/20"></div>
            <span className="font-body text-sm text-gray-500">Trusted over 2k+ companies</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-white/20"></div>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-4">
            {['Google', 'Cashfree', 'Flipkart', 'Swiggy', 'Razorpay', 'PhonePe', 'Zerodha'].map((company, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all duration-300"
              >
                <span className="font-body text-sm text-gray-400">{company}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// How It Works Section
// ============================================
const HowItWorksSection = () => {
  return (
    <section id="features" className="relative bg-black py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#E91E63]/10 rounded-full blur-[150px]"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="font-body text-sm text-gray-300">Our workflow</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            How our platform
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E91E63] to-[#FF4081]">
              makes your workflow easier
            </span>
          </h2>
        </div>

        {/* Two Column Cards */}
        <div className="grid md:grid-cols-2 gap-6 fade-up">
          {/* Left Card - Large */}
          <GlassCard className="h-full">
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E91E63] to-purple-600 flex items-center justify-center">
                  <Users size={20} className="text-white" />
                </div>
                <span className="font-body text-sm text-gray-400">Link Your Accounts</span>
              </div>
              <h3 className="font-display text-2xl text-white mb-4">Connect Everything</h3>
              <p className="font-body text-gray-400 leading-relaxed mb-8">
                Create your account in minutes and tailor the platform to meet your networking needs. Add all your social links in one place.
              </p>
              
              {/* Mini Dashboard Preview */}
              <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-body text-sm text-white">Welcome back, Arjun!</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="font-body text-xs text-gray-500">Total balance</p>
                    <p className="font-display text-lg text-white">$14,090,090.00</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="font-body text-xs text-gray-500">Monthly Income</p>
                    <p className="font-display text-lg text-white">$1,083,043.00</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Right Cards - Stacked */}
          <div className="flex flex-col gap-6">
            <GlassCard>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-[#E91E63] flex items-center justify-center">
                    <Smartphone size={20} className="text-white" />
                  </div>
                  <span className="font-body text-sm text-gray-400">No App Required</span>
                </div>
                <h3 className="font-display text-xl text-white mb-2">Works Everywhere</h3>
                <p className="font-body text-gray-400 text-sm">
                  Works on any smartphone with NFC. iOS, Android — doesn't matter. Just tap and connect.
                </p>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E91E63] to-orange-500 flex items-center justify-center">
                    <BarChart3 size={20} className="text-white" />
                  </div>
                  <span className="font-body text-sm text-gray-400">Analytics</span>
                </div>
                <h3 className="font-display text-xl text-white mb-2">Track Every Tap</h3>
                <p className="font-body text-gray-400 text-sm">
                  Know exactly when and where your card was used. Detailed analytics at your fingertips.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// Features Section
// ============================================
const FeaturesSection = () => {
  const features = [
    { icon: Smartphone, title: 'No app required', description: 'Works on any smartphone with NFC support.' },
    { icon: RefreshCw, title: 'Always updated', description: 'Change your details anytime. Never outdated.' },
    { icon: BarChart3, title: 'Smart analytics', description: 'Track every tap and connection made.' },
    { icon: Shield, title: 'Privacy first', description: 'You control what you share with others.' },
    { icon: Wifi, title: 'Works offline', description: 'No internet needed for the receiver.' },
    { icon: Globe, title: 'Premium themes', description: 'Choose from multiple beautiful themes.' },
  ];

  return (
    <section className="relative bg-black py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px]"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="font-body text-sm text-gray-300">Features</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white">
            Everything you need
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 fade-up">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="h-full">
                <div className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E91E63]/20 to-purple-500/20 flex items-center justify-center mb-6 border border-[#E91E63]/20">
                    <feature.icon size={24} className="text-[#E91E63]" />
                  </div>
                  <h3 className="font-display text-lg text-white mb-3">{feature.title}</h3>
                  <p className="font-body text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// CTA Section
// ============================================
const CTASection = () => {
  return (
    <section className="relative bg-black py-32 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-[#E91E63]/30 via-purple-500/20 to-[#E91E63]/30 rounded-full blur-[120px]"></div>
      
      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center fade-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E91E63]/30 bg-[#E91E63]/10 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute h-full w-full rounded-full bg-[#E91E63] opacity-75"></span>
            <span className="relative rounded-full h-2 w-2 bg-[#E91E63]"></span>
          </span>
          <span className="font-body text-sm text-[#E91E63]">Free shipping on all orders</span>
        </div>
        
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-6">
          Ready to upgrade your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E91E63] to-[#FF4081]">
            networking game?
          </span>
        </h2>
        
        <p className="font-body text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
          Join 10,000+ professionals who've made the switch. Your next meaningful connection is one tap away.
        </p>
        
        <Link
          href="/shop"
          className="group inline-flex items-center gap-3 px-10 py-4 rounded-full bg-white text-black font-display text-lg transition-all duration-500 hover:shadow-[0_0_50px_rgba(233,30,99,0.4)] hover:scale-105"
        >
          Get your Tavio card
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
        
        <p className="font-body text-sm text-gray-500 mt-8">
          Starting at ₹599 · Delivered in 3-5 days · 30-day money-back guarantee
        </p>
      </div>
    </section>
  );
};

// ============================================
// Footer
// ============================================
const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <Link href="/" className="font-display text-2xl text-white">
              TAVIO<span className="text-[#E91E63]">.</span>
            </Link>
            <p className="font-body text-sm text-gray-500 mt-2">
              India's premium NFC business card.
            </p>
          </div>
          
          <div className="flex gap-6">
            {['Features', 'Pricing', 'Contact', 'Privacy'].map((item) => (
              <Link key={item} href="#" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
        
        <div className="border-t border-white/5 mt-10 pt-8 text-center">
          <p className="font-body text-sm text-gray-600">
            © 2025 Tavio. Made with 💖 in India
          </p>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// Main Page Component
// ============================================
export default function Home() {
  useGsapAnimation();

  return (
    <main className="bg-black">
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
