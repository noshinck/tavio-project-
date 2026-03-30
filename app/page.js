'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, Smartphone, RefreshCw, BarChart3, Palette, Wifi, IndianRupee, Linkedin, Phone, Mail, Instagram, ExternalLink } from 'lucide-react';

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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      isScrolled ? 'bg-cream/95 backdrop-blur-sm border-b border-[rgba(0,0,0,0.09)]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="font-display text-xl md:text-2xl text-ink">
            TAVIO<span className="text-tavio-green">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/pricing" className="font-body text-sm text-ink hover:text-tavio-green transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="font-body text-sm text-ink hover:text-tavio-green transition-colors">
              Sign in
            </Link>
            <Link href="/shop" className="btn-primary flex items-center gap-2">
              Get your card <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-cream border-b border-[rgba(0,0,0,0.09)] py-4 px-4">
            <div className="flex flex-col gap-4">
              <Link href="/pricing" className="font-body text-sm text-ink py-2">Pricing</Link>
              <Link href="/login" className="font-body text-sm text-ink py-2">Sign in</Link>
              <Link href="/shop" className="btn-primary text-center">Get your card</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="min-h-screen bg-cream flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          {/* Left Content - 60% */}
          <div className="lg:col-span-3 animate-[fade-in-up_0.6s_ease-out]">
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6">
              One tap<span className="text-tavio-green">.</span>
              <br />
              <span className="text-tavio-green">Every impression.</span>
            </h1>
            <p className="font-body-light text-lg md:text-xl text-slate max-w-xl mb-8">
              The NFC business card for India's professionals. No app. No fumbling. Just tap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/shop" className="btn-primary text-center flex items-center justify-center gap-2">
                Get your card <ArrowRight size={16} />
              </Link>
              <Link href="#how-it-works" className="btn-outline text-center">
                See how it works
              </Link>
            </div>
            <p className="font-body text-sm text-slate">
              Trusted by professionals at <span className="font-medium text-ink">Google</span> · <span className="font-medium text-ink">Cashfree</span> · <span className="font-medium text-ink">Flipkart</span> events
            </p>
          </div>

          {/* Right Content - Phone Mockup - 40% */}
          <div className="lg:col-span-2 flex justify-center lg:justify-end animate-[fade-in-up_0.8s_ease-out]">
            <div className="relative w-64 md:w-72">
              {/* Phone Frame */}
              <div className="bg-ink rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-ink rounded-[2rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="h-6 bg-ink flex items-center justify-center">
                    <div className="w-20 h-5 bg-ink rounded-full"></div>
                  </div>
                  {/* Profile Card Preview */}
                  <div className="bg-[#111111] p-6 min-h-[400px]">
                    {/* Cover Color Bar */}
                    <div className="h-16 bg-tavio-green rounded-lg mb-4"></div>
                    {/* Avatar */}
                    <div className="flex justify-center -mt-12 mb-4">
                      <div className="w-20 h-20 rounded-full bg-tavio-green-pale border-4 border-[#111111] flex items-center justify-center">
                        <span className="font-display text-2xl text-tavio-green">AK</span>
                      </div>
                    </div>
                    {/* Name */}
                    <h3 className="font-display text-xl text-white text-center mb-1">Arjun Kumar</h3>
                    <p className="font-body-light text-sm text-gray-400 text-center mb-4">Product Manager at Cashfree</p>
                    {/* Links Preview */}
                    <div className="space-y-2">
                      <div className="bg-white/10 rounded-lg p-3 flex items-center gap-3">
                        <Linkedin size={18} className="text-white" />
                        <span className="font-body text-sm text-white">LinkedIn</span>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 flex items-center gap-3">
                        <Phone size={18} className="text-white" />
                        <span className="font-body text-sm text-white">Call me</span>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 flex items-center gap-3">
                        <Mail size={18} className="text-white" />
                        <span className="font-body text-sm text-white">Email</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -z-10 top-10 -right-4 w-32 h-32 bg-tavio-green/10 rounded-full blur-3xl"></div>
            </div>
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
      description: 'Order a Tavio NFC card. Delivered anywhere in India.'
    },
    {
      number: '02',
      title: 'Set up your profile',
      description: 'Scan the QR, fill your details in 2 minutes.'
    },
    {
      number: '03',
      title: 'Tap anywhere',
      description: 'Your profile opens instantly on anyone\'s phone.'
    }
  ];

  return (
    <section id="how-it-works" className="bg-ink py-20 md:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white text-center mb-16">
          Three steps<span className="text-tavio-green">.</span> One tap<span className="text-tavio-green">.</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center md:text-left">
              <span className="font-display text-5xl md:text-6xl text-tavio-green mb-4 block">
                {step.number}
              </span>
              <h3 className="font-display text-xl md:text-2xl text-white mb-3">
                {step.title}
              </h3>
              <p className="font-body-light text-gray-400">
                {step.description}
              </p>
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
      title: 'No app needed',
      description: 'Works on every phone out of the box'
    },
    {
      icon: RefreshCw,
      title: 'Updates instantly',
      description: 'Change your details anytime. Card never expires.'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'See how many times your card was tapped'
    },
    {
      icon: Palette,
      title: 'Premium design',
      description: '3 themes. Your profile, your style.'
    },
    {
      icon: Wifi,
      title: 'Works offline',
      description: "No internet needed on the receiver's side"
    },
    {
      icon: IndianRupee,
      title: 'India-first pricing',
      description: 'Plans starting free. Not $15/month.'
    }
  ];

  return (
    <section className="bg-cream py-20 md:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink text-center mb-4">
          Everything you need<span className="text-tavio-green">.</span>
        </h2>
        <p className="font-body-light text-lg text-slate text-center mb-16">
          Nothing you don't.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 md:p-8 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
              <div className="w-12 h-12 bg-tavio-green-pale rounded-lg flex items-center justify-center mb-4">
                <feature.icon size={24} className="text-tavio-green" />
              </div>
              <h3 className="font-display text-lg mb-2 text-ink">
                {feature.title}
              </h3>
              <p className="font-body-light text-slate">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Social Proof Section
const SocialProofSection = () => {
  const testimonials = [
    {
      quote: "At the Google Developer Summit, I tapped my Tavio card 47 times. Zero LinkedIn requests lost. This is the future.",
      author: "Priya Sharma",
      role: "Engineering Manager, Google"
    },
    {
      quote: "Our entire team switched to Tavio. The analytics alone are worth it — we now know exactly who's interested.",
      author: "Rahul Mehta",
      role: "Head of Partnerships, Cashfree"
    }
  ];

  return (
    <section className="bg-tavio-green-pale py-20 md:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink text-center mb-4">
          Used at India's best tech events<span className="text-tavio-green">.</span>
        </h2>
        <p className="font-body text-lg text-slate text-center mb-12">
          Google Developer Groups · Cashfree · Flipkart · Startup India
        </p>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 md:p-8 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
              <p className="font-body text-ink text-lg mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-display text-sm text-ink">{testimonial.author}</p>
                <p className="font-body-light text-sm text-slate">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Pricing Preview Section
const PricingPreviewSection = () => {
  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: '/forever',
      features: ['1 profile link', 'Basic theme', 'Tavio branding'],
      highlighted: false
    },
    {
      name: 'Pro',
      price: '₹199',
      period: '/month',
      features: ['Unlimited links', 'All themes', 'Analytics', 'No branding'],
      highlighted: true,
      badge: 'Most popular'
    },
    {
      name: 'Business',
      price: '₹499',
      period: '/month',
      features: ['Everything in Pro', 'Team management', 'Custom branding', 'Priority support'],
      highlighted: false
    }
  ];

  return (
    <section className="bg-cream py-20 md:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ink text-center mb-16">
          Simple pricing<span className="text-tavio-green">.</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white p-6 md:p-8 rounded-lg border card-shadow relative ${
                plan.highlighted
                  ? 'border-tavio-green border-2'
                  : 'border-[rgba(0,0,0,0.09)]'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-tavio-green text-white font-body text-xs px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <h3 className="font-display text-xl text-ink mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="font-display text-4xl text-ink">{plan.price}</span>
                <span className="font-body-light text-slate">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="font-body text-sm text-slate flex items-center gap-2">
                    <span className="text-tavio-green">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/pricing" className="font-display text-tavio-green hover:text-tavio-green-light transition-colors inline-flex items-center gap-2">
            See full pricing <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="bg-ink py-20 md:py-28 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-8">
          Your next connection is one tap away<span className="text-tavio-green">.</span>
        </h2>
        <Link href="/shop" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
          Get your Tavio card <ArrowRight size={20} />
        </Link>
        <p className="font-body-light text-gray-400 mt-6">
          Starting at ₹599 · Delivered anywhere in India
        </p>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-ink border-t border-white/10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <Link href="/" className="font-display text-2xl text-white">
            TAVIO<span className="text-tavio-green">.</span>
          </Link>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <Link href="/shop" className="font-body text-sm text-gray-400 hover:text-white transition-colors">Shop</Link>
            <Link href="/pricing" className="font-body text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="/business" className="font-body text-sm text-gray-400 hover:text-white transition-colors">Business</Link>
            <Link href="/login" className="font-body text-sm text-gray-400 hover:text-white transition-colors">Login</Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-gray-500">
            © 2025 Tavio · All rights reserved
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="font-body text-sm text-gray-500 hover:text-gray-400 transition-colors">Privacy</Link>
            <Link href="/terms" className="font-body text-sm text-gray-500 hover:text-gray-400 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Page Component
export default function Home() {
  return (
    <main className="bg-cream">
      <Navigation />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <SocialProofSection />
      <PricingPreviewSection />
      <CTASection />
      <Footer />
    </main>
  );
}
