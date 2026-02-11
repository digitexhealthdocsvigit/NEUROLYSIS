import { useEffect, useRef, useState } from 'react';
import { 
  Brain, 
  Sparkles, 
  Scan, 
  Building2, 
  User, 
  Palette, 
  Home,
  ChevronRight,
  Play,
  Award,
  TrendingUp,
  Zap,
  Shield,
  Smartphone,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { NeuralAdviceDemo } from '@/components/NeuralAdviceDemo';
import './App.css';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Platform', href: '#pillars' },
    { label: 'Science', href: '#science' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Enterprise', href: '#enterprise' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-obsidian border-b border-gold/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 border border-gold/50 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-500" />
              <Brain className="w-5 h-5 text-gold relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg lg:text-xl text-gold tracking-wider">NEUROLYSIS</span>
              <span className="text-[10px] text-gold/60 tracking-[0.3em] uppercase">AI Platform</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-gold/70 hover:text-gold transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button 
              variant="ghost" 
              className="text-gold/70 hover:text-gold hover:bg-gold/10"
            >
              Sign In
            </Button>
            <Button 
              className="bg-gold text-obsidian hover:bg-gold-light font-medium px-6"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gold"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden glass-obsidian border-t border-gold/20 py-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gold/70 hover:text-gold transition-colors px-4 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Separator className="bg-gold/20" />
              <div className="flex flex-col gap-2 px-4">
                <Button variant="ghost" className="text-gold/70 justify-start">
                  Sign In
                </Button>
                <Button className="bg-gold text-obsidian">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/hero-bg.jpg" 
          alt="NEUROLYSIS Neural Network" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0 neural-grid opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-obsidian/50 backdrop-blur-sm mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm text-gold/80 tracking-wide">Powered by Neuroscience & AI</span>
          </div>

          {/* Main Title */}
          <h1 className={`font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-gold mb-6 leading-tight transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            NEUROLYSIS
          </h1>
          
          <p className={`text-xl sm:text-2xl md:text-3xl text-gold-light font-light mb-4 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            The Universal Standard of Visual Value
          </p>

          <p className={`max-w-2xl mx-auto text-gold/60 text-base sm:text-lg mb-12 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Decode beauty through neuroscience. Our AI analyzes visual aesthetics using the same 
            neural pathways that activate your brain's reward center — the mOFC.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Button 
              size="lg"
              className="bg-gold text-obsidian hover:bg-gold-light font-medium px-8 py-6 text-base group animate-pulse-gold"
            >
              <Play className="w-5 h-5 mr-2" />
              Get it on Google Play
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-gold/50 text-gold hover:bg-gold/10 hover:border-gold px-8 py-6 text-base group"
            >
              <Award className="w-5 h-5 mr-2" />
              N-Score Certification (B2B)
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Stats */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {[
              { value: '10M+', label: 'Images Analyzed' },
              { value: '98%', label: 'Accuracy Rate' },
              { value: '50+', label: 'Enterprise Clients' },
              { value: '4.9★', label: 'App Rating' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-2xl sm:text-3xl text-gold mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gold/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-gold/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}

// Three Pillars Section
function PillarsSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      id: 1,
      title: 'Human Pillar',
      subtitle: 'Facial Aesthetics & Style',
      description: 'Analyze facial symmetry, golden ratio proportions, and personal style alignment with 2026 Indian fashion trends.',
      features: [
        'Facial Symmetry Scoring',
        'Golden Ratio Analysis',
        'Lehenga & Saree Matching',
        'Gen-Z Style Recommendations',
      ],
      icon: User,
      image: '/human-pillar.jpg',
      stats: { score: 'N-Score: 0-100', metric: 'Facial Harmony Index' },
    },
    {
      id: 2,
      title: 'Design Pillar',
      subtitle: 'Product & Visual Design',
      description: 'Evaluate product aesthetics, packaging design, and visual assets using Birkhoff\'s Aesthetic Measure principles.',
      features: [
        'Product Design Scoring',
        'Packaging Aesthetics',
        'Brand Visual Analysis',
        'Color Harmony Evaluation',
      ],
      icon: Palette,
      image: '/design-pillar.jpg',
      stats: { score: 'M = O/C', metric: 'Birkhoff Measure' },
    },
    {
      id: 3,
      title: 'Environment Pillar',
      subtitle: 'Spaces & Architecture',
      description: 'Assess interior design, architectural spaces, and environmental aesthetics for optimal visual harmony.',
      features: [
        'Interior Design Scoring',
        'Spatial Harmony Analysis',
        'Architectural Proportions',
        'Ambient Aesthetics',
      ],
      icon: Home,
      image: '/environment-pillar.jpg',
      stats: { score: 'E-Score: 0-100', metric: 'Spatial Balance Index' },
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="pillars" 
      className="relative py-24 lg:py-32 bg-obsidian"
    >
      <div className="absolute inset-0 neural-grid opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Badge className="bg-gold/10 text-gold border-gold/30 mb-4">
            <Scan className="w-3 h-3 mr-1" />
            Three Pillars
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gold mb-4">
            Comprehensive Aesthetic Analysis
          </h2>
          <p className="max-w-2xl mx-auto text-gold/60 text-base sm:text-lg">
            Our AI platform evaluates visual value across three dimensions — Humans, Designs, and Environments — 
            using scientifically-proven neuroaesthetic principles.
          </p>
        </div>

        {/* Pillar Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <Card
              key={pillar.id}
              className={`group relative bg-obsidian-light border-gold/20 overflow-hidden cursor-pointer transition-all duration-700 hover:border-gold/50 hover:shadow-gold-lg ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setActiveCard(pillar.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pillar.image} 
                  alt={pillar.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-light via-obsidian-light/50 to-transparent" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-obsidian/80 border border-gold/30 flex items-center justify-center">
                  <pillar.icon className="w-6 h-6 text-gold" />
                </div>

                {/* Stats Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gold/20 border border-gold/30">
                  <span className="text-xs text-gold font-medium">{pillar.stats.score}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="font-serif text-xl text-gold mb-1">{pillar.title}</h3>
                <p className="text-sm text-gold/50 mb-4">{pillar.subtitle}</p>
                <p className="text-gold/70 text-sm mb-6">{pillar.description}</p>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                  {pillar.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gold/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Metric */}
                <div className="pt-4 border-t border-gold/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gold/40">Primary Metric</span>
                    <span className="text-sm text-gold font-medium">{pillar.stats.metric}</span>
                  </div>
                </div>

                {/* Hover Action */}
                <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-obsidian to-transparent transition-all duration-300 ${
                  activeCard === pillar.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <Button className="w-full bg-gold text-obsidian hover:bg-gold-light">
                    Explore {pillar.title}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Science Section
function ScienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="science" 
      className="relative py-24 lg:py-32 bg-obsidian-light"
    >
      <div className="absolute inset-0 neural-grid opacity-10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4">
              <Brain className="w-3 h-3 mr-1" />
              The Science
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gold mb-6">
              Rooted in Neuroscience
            </h2>
            <p className="text-gold/70 text-base sm:text-lg mb-6">
              NEUROLYSIS is built on decades of neuroaesthetic research. When you perceive beauty, 
              your brain's <span className="text-gold font-medium">medial orbitofrontal cortex (mOFC)</span> — 
              the reward center — lights up with activity.
            </p>
            <p className="text-gold/60 text-sm sm:text-base mb-8">
              Our AI models are trained to recognize the same visual patterns that activate this neural 
              pathway, quantifying beauty through the lens of human brain chemistry.
            </p>

            {/* Formula Card */}
            <div className="bg-obsidian border border-gold/20 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-5 h-5 text-gold" />
                <span className="text-gold font-medium">Birkhoff's Aesthetic Measure</span>
              </div>
              <div className="flex items-center justify-center py-4">
                <div className="text-center">
                  <div className="font-serif text-4xl sm:text-5xl text-gold mb-2">M = O / C</div>
                  <div className="text-sm text-gold/60">
                    <span className="text-gold">M</span> = Aesthetic Measure | 
                    <span className="text-gold"> O</span> = Order | 
                    <span className="text-gold"> C</span> = Complexity
                  </div>
                </div>
              </div>
              <p className="text-xs text-gold/40 text-center">
                Beauty increases as order increases and complexity decreases
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-gold/60">
                <Zap className="w-4 h-4 text-gold" />
                <span className="text-sm">Real-time Analysis</span>
              </div>
              <div className="flex items-center gap-2 text-gold/60">
                <Shield className="w-4 h-4 text-gold" />
                <span className="text-sm">Scientifically Validated</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Brain Visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                  {/* Outer Ring */}
                  <div className="absolute inset-0 border-2 border-gold/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
                  <div className="absolute inset-4 border border-gold/30 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                  
                  {/* Inner Brain */}
                  <div className="absolute inset-8 bg-obsidian border-2 border-gold/40 rounded-full flex items-center justify-center glow-gold">
                    <Brain className="w-24 h-24 lg:w-32 lg:h-32 text-gold" />
                  </div>
                  
                  {/* Orbiting Elements */}
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-4 h-4 bg-gold rounded-full"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${i * 60}deg) translateX(140px) rotate(-${i * 60}deg)`,
                        animation: `float 3s ease-in-out infinite`,
                        animationDelay: `${i * 0.5}s`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-0 right-0 bg-obsidian/80 border border-gold/30 rounded-lg px-4 py-2">
                <span className="text-xs text-gold/60">mOFC Activation</span>
                <div className="text-lg text-gold font-medium">High</div>
              </div>
              
              <div className="absolute bottom-0 left-0 bg-obsidian/80 border border-gold/30 rounded-lg px-4 py-2">
                <span className="text-xs text-gold/60">Reward Response</span>
                <div className="text-lg text-gold font-medium">Triggered</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Solutions Section
function SolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const solutions = [
    {
      icon: Smartphone,
      title: 'Neural Mirror App',
      description: 'Get instant N-Scores for your photos. Perfect for Indian fashion enthusiasts evaluating Lehengas, Sarees, and Gen-Z styles.',
      features: ['Camera Analysis', 'Style Recommendations', 'Trend Matching'],
    },
    {
      icon: Building2,
      title: 'Enterprise API',
      description: 'Integrate aesthetic scoring into your platform. Used by fashion retailers, design agencies, and architecture firms.',
      features: ['RESTful API', 'Batch Processing', 'Custom Metrics'],
    },
    {
      icon: Award,
      title: 'N-Score Certification',
      description: 'Official certification program for designers, stylists, and brands. Validate your aesthetic expertise.',
      features: ['Professional Badge', 'Client Trust', 'Industry Recognition'],
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="solutions" 
      className="relative py-24 lg:py-32 bg-obsidian"
    >
      <div className="absolute inset-0 neural-grid opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Badge className="bg-gold/10 text-gold border-gold/30 mb-4">
            <Zap className="w-3 h-3 mr-1" />
            Solutions
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gold mb-4">
            For Every Use Case
          </h2>
          <p className="max-w-2xl mx-auto text-gold/60 text-base sm:text-lg">
            Whether you're an individual exploring personal style or an enterprise optimizing visual assets, 
            NEUROLYSIS has a solution for you.
          </p>
        </div>

        {/* Solution Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`group relative bg-obsidian-light border border-gold/20 rounded-lg p-8 hover:border-gold/50 transition-all duration-700 hover:shadow-gold ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="w-14 h-14 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <solution.icon className="w-7 h-7 text-gold" />
              </div>
              
              <h3 className="font-serif text-xl text-gold mb-3">{solution.title}</h3>
              <p className="text-gold/60 text-sm mb-6">{solution.description}</p>
              
              <ul className="space-y-2">
                {solution.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gold/50">
                    <ChevronRight className="w-4 h-4 text-gold/30" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-gold/10">
                <Button variant="ghost" className="text-gold hover:text-gold-light hover:bg-gold/10 p-0 group/btn">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Enterprise/B2B Section
function EnterpriseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const industries = [
    { name: 'Fashion & Retail', description: 'Optimize product photography and styling' },
    { name: 'Architecture', description: 'Evaluate spatial design and proportions' },
    { name: 'Marketing', description: 'Score visual campaign effectiveness' },
    { name: 'Beauty', description: 'Analyze facial aesthetics and treatments' },
  ];

  return (
    <section 
      ref={sectionRef}
      id="enterprise" 
      className="relative py-24 lg:py-32 bg-obsidian-light"
    >
      <div className="absolute inset-0 neural-grid opacity-10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Badge className="bg-gold/10 text-gold border-gold/30 mb-4">
            <Building2 className="w-3 h-3 mr-1" />
            Enterprise
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gold mb-4">
            N-Score Certification Program
          </h2>
          <p className="max-w-2xl mx-auto text-gold/60 text-base sm:text-lg">
            Join leading Indian fashion houses, design studios, and beauty brands in adopting 
            the universal standard of visual value.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Industries */}
          <div className={`grid sm:grid-cols-2 gap-4 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            {industries.map((industry, index) => (
              <div 
                key={index}
                className="bg-obsidian border border-gold/20 rounded-lg p-6 hover:border-gold/40 transition-colors"
              >
                <h4 className="font-serif text-lg text-gold mb-2">{industry.name}</h4>
                <p className="text-sm text-gold/50">{industry.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Card */}
          <div className={`bg-obsidian border border-gold/30 rounded-2xl p-8 lg:p-10 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-gold">Get Certified</h3>
                <p className="text-sm text-gold/50">B2B Partnership Program</p>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                'Official N-Score Certification Badge',
                'API Access with 1M+ calls/month',
                'Dedicated Account Manager',
                'Custom Model Training',
                'Priority Support',
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-gold/70">
                  <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-gold" />
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>

            <Button className="w-full bg-gold text-obsidian hover:bg-gold-light py-6 text-base">
              Apply for Certification
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-center text-xs text-gold/40 mt-4">
              Starting at ₹2,50,000/year for Indian enterprises
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-gold/10">
      <div className="absolute inset-0 neural-grid opacity-5" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-gold/50 rounded-lg rotate-45 flex items-center justify-center">
                <Brain className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="font-serif text-xl text-gold tracking-wider">NEUROLYSIS</span>
              </div>
            </div>
            <p className="text-gold/50 text-sm max-w-md mb-6">
              The Universal Standard of Visual Value. Decoding beauty through neuroscience 
              and AI for individuals and enterprises across India and beyond.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map((social) => (
                <a 
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/50 transition-colors"
                >
                  <span className="text-xs">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-gold mb-4">Platform</h4>
            <ul className="space-y-2">
              {['Human Pillar', 'Design Pillar', 'Environment Pillar', 'API Docs', 'Pricing'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gold/50 hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-gold mb-4">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Careers', 'Research', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gold/50 hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-gold/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gold/30">
            © 2026 NEUROLYSIS AI. All rights reserved. Built with neuroscientific precision.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
              <a key={link} href="#" className="text-xs text-gold/30 hover:text-gold/50 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-obsidian text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <PillarsSection />
        <ScienceSection />
        <SolutionsSection />
        <EnterpriseSection />
        <section className="py-16 bg-gray-900/50">
          <div className="max-w-6xl mx-auto px-4">
            <NeuralAdviceDemo />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
