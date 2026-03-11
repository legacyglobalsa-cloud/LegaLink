import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CreditCard, Star, Quote, ChevronRight, ChevronLeft, MapPin, Plane, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';

export default function Home() {
  // ==================== HERO SLIDES DATA ====================
  const heroSlides = [
    {
      id: 'halong',
      image: 'https://images.unsplash.com/photo-1573270689103-d7a4e42b609a?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80',
      country: 'Vietnam',
      destination: 'Ha Long Bay',
      tagline: 'UNESCO World Heritage',
      headline: 'Sail Through the\nEmerald Kingdom',
      description: 'Cruise through thousands of towering limestone karsts rising from stunning emerald waters. Experience UNESCO-recognized beauty.',
      price: '₱25,999',
      duration: '5 Days / 4 Nights',
    },
    {
      id: 'boracay',
      image: 'https://plus.unsplash.com/premium_photo-1664283661568-859f7aff0b20?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80',
      country: 'Philippines',
      destination: 'Boracay',
      tagline: "World's Best Beach",
      headline: 'Paradise of\nWhite Sand',
      description: 'World-famous powdery white sand, turquoise waters, and vibrant nightlife. The ultimate tropical escape for families.',
      price: '₱12,500',
      duration: '3 Days / 2 Nights',
    },
    {
      id: 'ninhbinh',
      image: 'https://plus.unsplash.com/premium_photo-1692731798248-58f1ffe9da0a?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8bmluaCUyMGJpbmh8ZW58MHx8fHwxNzczMTU0NTM4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80',
      country: 'Vietnam',
      destination: 'Ninh Binh',
      tagline: 'Hidden Gem',
      headline: 'The Inland\nHa Long Bay',
      description: 'Navigate through breathtaking rice paddies, ancient temples, and dramatic limestone caves. Vietnam\'s most magical landscape.',
      price: '₱19,888',
      duration: '4 Days / 3 Nights',
    },
    {
      id: 'elnido',
      image: 'https://plus.unsplash.com/premium_photo-1664302743143-fc6eb752e32d?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8ZWwlMjBuaWRvfGVufDB8fHx8MTc3MzE1NDUzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80',
      country: 'Philippines',
      destination: 'El Nido, Palawan',
      tagline: 'Island Paradise',
      headline: 'Discover Hidden\nLagoons & Beaches',
      description: 'Explore crystal-clear lagoons, hidden beaches, and dramatic limestone cliffs in the Philippines\' last ecological frontier.',
      price: '₱18,200',
      duration: '4 Days / 3 Nights',
    },
  ];

  const SLIDE_DURATION = 6000; // 6 seconds per slide
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, [heroSlides.length]);

  // Auto-advance timer
  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [nextSlide, currentSlide]);

  const slide = heroSlides[currentSlide];

  // ==================== OTHER DATA ====================
  const destinations = [
    {
      id: 'halong', name: 'Ha Long Bay', country: 'Vietnam', tag: 'UNESCO Heritage',
      image: 'https://plus.unsplash.com/premium_photo-1692731797626-fa37b7fbfd91?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      description: 'Cruise through emerald waters and towering limestone karsts.',
    },
    {
      id: 'boracay', name: 'Boracay', country: 'Philippines', tag: 'White Beach',
      image: 'https://plus.unsplash.com/premium_photo-1664283661568-859f7aff0b20?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      description: 'World-famous powdery white sand and vibrant nightlife.',
    },
    {
      id: 'ninhbinh', name: 'Ninh Binh', country: 'Vietnam', tag: 'Hidden Gem',
      image: 'https://plus.unsplash.com/premium_photo-1692731798248-58f1ffe9da0a?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8bmluaCUyMGJpbmh8ZW58MHx8fHwxNzczMTU0NTM4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      description: 'The "Ha Long Bay on land" with stunning rice fields and caves.',
    },
    {
      id: 'elnido', name: 'El Nido', country: 'Philippines', tag: 'Island Paradise',
      image: 'https://plus.unsplash.com/premium_photo-1664302743143-fc6eb752e32d?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8ZWwlMjBuaWRvfGVufDB8fHx8MTc3MzE1NDUzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      description: 'Hidden lagoons and pristine beaches in Palawan paradise.',
    }
  ];

  const testimonials = [
    { name: "Maria Santos", role: "Nurse · Dubai, UAE", rating: 5, quote: "LegaLink made my Boracay trip so easy! Using Tabby, I didn't have to touch my savings at all. I booked for my whole family!", avatar: "MS" },
    { name: "Juan Dela Cruz", role: "Engineer · Riyadh, KSA", rating: 5, quote: "Booked a trip to Da Nang for my whole family using Tamara. Fast approval, smooth itinerary, zero hidden fees. Highly recommended!", avatar: "JD" },
    { name: "Ana Reyes", role: "Teacher · Doha, Qatar", rating: 5, quote: "The BBMG raffle program is a game-changer! Won free flight tickets just by inviting my friends to visit the Philippines.", avatar: "AR" },
    { name: "Carlo Mendoza", role: "IT Specialist · Abu Dhabi", rating: 5, quote: "As an OFW, flexible payment plans are a lifesaver. LegaLink + Tabby let us enjoy Ha Long Bay without the financial stress.", avatar: "CM" }
  ];

  // Animation variants
  const bgVariants = {
    enter: (dir: number) => ({ opacity: 0, scale: 1.1, x: dir > 0 ? 100 : -100 }),
    center: { opacity: 1, scale: 1, x: 0, transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const } },
    exit: (dir: number) => ({ opacity: 0, scale: 1.05, x: dir > 0 ? -100 : 100, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const } }),
  };

  const textVariants = {
    enter: { opacity: 0, y: 40 },
    center: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3, ease: [0.23, 1, 0.32, 1] as const } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.4 } },
  };

  const staggerContainer = {
    center: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
  };

  return (
    <div className="w-full">
      {/* ====================== NETFLIX-STYLE HERO ====================== */}
      <section className="relative h-screen w-full overflow-hidden bg-[#0a0a1a]">
        {/* Background Images with crossfade */}
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={slide.id}
            custom={direction}
            variants={bgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slide.image}
              alt={slide.destination}
              className="w-full h-full object-cover"
            />
            {/* Cinematic overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a1a]/95 via-[#0a0a1a]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-[#0a0a1a]/30" />
          </motion.div>
        </AnimatePresence>

        {/* Vignette */}
        <div className="absolute inset-0 z-10" style={{ boxShadow: 'inset 0 0 200px rgba(10,10,26,0.5)' }} />

        {/* Main Content */}
        <div className="relative z-20 h-full flex flex-col justify-center pb-36">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
            <div className="max-w-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + '-content'}
                  variants={staggerContainer}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {/* Country tag */}
                  <motion.div variants={textVariants}>
                    <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 font-semibold tracking-wide text-xs mb-5">
                      <MapPin className="w-3 h-3 text-[#F5C518]" />
                      {slide.country} · {slide.tagline}
                    </span>
                  </motion.div>

                  {/* Headline */}
                  <motion.h1 variants={textVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-[1] tracking-tight whitespace-pre-line">
                    {slide.headline}
                  </motion.h1>

                  {/* Description */}
                  <motion.p variants={textVariants} className="text-sm md:text-base text-white/60 mb-6 max-w-md leading-relaxed">
                    {slide.description}
                  </motion.p>

                  {/* Price + duration bar */}
                  <motion.div variants={textVariants} className="flex flex-wrap items-center gap-3 mb-8">
                    <div className="glass-panel-dark rounded-xl px-4 py-2.5 flex items-center gap-3">
                      <span className="text-xl font-extrabold text-white">{slide.price}</span>
                      <div className="w-px h-7 bg-white/15" />
                      <div className="text-xs">
                        <p className="text-[#F5C518] font-bold">All-in Package</p>
                        <p className="text-white/50 flex items-center gap-1"><Calendar className="w-3 h-3" /> {slide.duration}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-white/40 font-medium flex items-center gap-1.5">
                      <Plane className="w-3 h-3 text-[#E8315B]" /> Flight + Hotel + Tours
                    </span>
                  </motion.div>

                  {/* CTA Buttons */}
                  <motion.div variants={textVariants} className="flex flex-col sm:flex-row items-start gap-3">
                    <Link to="/packages" className="btn-brand px-7 py-3.5 rounded-full text-sm flex items-center gap-2 shadow-xl shadow-[#E8315B]/25">
                      Book This Package <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to={`/destinations#${slide.id}`} className="px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-md text-white font-bold text-sm border border-white/15 hover:bg-white/20 transition-all flex items-center gap-2">
                      Explore {slide.destination}
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ========== Bottom Bar: Progress + Nav ========== */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/80 to-transparent pt-16">
          {/* Slide thumbnails */}
          <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-6">
            <div className="flex items-center gap-3">
              {/* Prev / Next */}
              <button onClick={prevSlide} className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white transition-all border border-white/10 shrink-0">
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Slide indicators */}
              <div className="flex-1 grid grid-cols-4 gap-2">
                {heroSlides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => goToSlide(i)}
                    className={`group relative rounded-lg overflow-hidden transition-all duration-500 ${
                      i === currentSlide ? 'ring-2 ring-[#E8315B] ring-offset-1 ring-offset-[#0a0a1a]' : 'opacity-40 hover:opacity-70'
                    }`}
                  >
                    <div className="relative h-14 md:h-16">
                      <img src={s.image} alt={s.destination} className="w-full h-full object-cover" />
                      <div className={`absolute inset-0 ${i === currentSlide ? 'bg-[#E8315B]/20' : 'bg-black/50'} transition-colors`} />
                      <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/60 to-transparent">
                        <p className="text-white text-[9px] font-bold truncate">{s.destination}</p>
                      </div>
                    </div>
                    {/* Progress bar on active */}
                    {i === currentSlide && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20">
                        <motion.div
                          className="h-full bg-[#E8315B]"
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                          key={currentSlide + '-progress'}
                        />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <button onClick={nextSlide} className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white transition-all border border-white/10 shrink-0">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== BNPL TRUST STRIP ====================== */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <CreditCard className="w-5 h-5 text-[#E8315B]" />
            <span className="font-semibold text-slate-700">Pay in 4 Installments</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-black text-white px-3 py-1.5 rounded-lg font-bold text-xs tracking-wide">tabby</span>
            <span className="bg-[#F5C518] text-[#2D2D2D] px-3 py-1.5 rounded-lg font-bold text-xs tracking-wide">tamara</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Shield className="w-5 h-5 text-[#F5C518]" />
            <span className="font-semibold text-slate-700">DOT Verified Partner</span>
            <span className="hidden sm:block text-slate-300">|</span>
            <span className="font-medium text-slate-600">Linking you to the World</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span className="font-semibold text-slate-700">Halal Hotel & Dining Partners</span>
            <span className="hidden sm:block text-slate-300">|</span>
            <span className="font-medium text-slate-600">Vietnam & the Philippines</span>
          </div>
        </div>
      </section>

      {/* ====================== FEATURED DESTINATIONS ====================== */}
      <section className="py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-[#E8315B] font-bold text-sm uppercase tracking-wider">
                Handpicked for You
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E] mt-3">
                Top Tropical Escapes
              </h2>
            </div>
            <Link to="/destinations" className="flex items-center gap-2 text-[#E8315B] font-bold hover:gap-3 transition-all text-sm">
              View all destinations <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative rounded-3xl overflow-hidden bg-white hover-lift cursor-pointer border border-slate-100"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={dest.image} alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                  <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-[#E8315B] uppercase tracking-wider">
                    {dest.tag}
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <p className="text-white/70 text-xs font-medium flex items-center gap-1"><MapPin className="w-3 h-3" />{dest.country}</p>
                    <h3 className="text-xl font-extrabold text-white">{dest.name}</h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-slate-500 text-sm mb-4">{dest.description}</p>
                  <Link to={`/destinations#${dest.id}`} className="inline-flex items-center gap-2 text-[#E8315B] text-sm font-bold group-hover:gap-3 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== PROMOS & PERKS ====================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* BNPL Card */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative bg-gradient-to-br from-[#1A1A2E] to-[#2D2D4E] rounded-[2rem] p-10 lg:p-12 overflow-hidden hover-lift group">
              <div className="absolute top-0 right-0 w-60 h-60 bg-[#E8315B]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#F5C518]/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <span className="inline-block bg-[#E8315B]/20 text-[#E8315B] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  Buy Now, Pay Later
                </span>
                <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                  Travel Now, Pay<br/>Over 4 Months
                </h3>
                <p className="text-slate-400 mb-8 max-w-md leading-relaxed">
                  Partnered with Tabby & Tamara to offer zero-interest installments. No late fees, no hidden charges. Available for GCC and global OFWs.
                </p>
                <div className="flex items-center gap-4">
                  <div className="px-5 py-2.5 bg-white text-black rounded-xl font-bold text-sm">tabby</div>
                  <div className="px-5 py-2.5 bg-[#F5C518] text-[#2D2D2D] rounded-xl font-bold text-sm">tamara</div>
                </div>
              </div>
            </motion.div>

            {/* BBMG Card */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative bg-gradient-to-br from-[#FDE8EE] to-[#FEF9E7] rounded-[2rem] p-10 lg:p-12 overflow-hidden hover-lift border border-[#E8315B]/10">
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#E8315B]/5 rounded-full" />
              <div className="relative z-10">
                <span className="inline-block bg-[#F5C518]/20 text-[#D4A90F] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                  OFW Exclusive
                </span>
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#1A1A2E] mb-4 leading-tight">
                  Bisita Be My Guest<br/>Raffle Program
                </h3>
                <p className="text-slate-600 mb-8 max-w-md leading-relaxed">
                  Invite friends to visit the Philippines! Earn raffle entries for a house & lot, free flights, and premium vacation packages through DOT's BBMG.
                </p>
                <Link to="/about" className="inline-flex items-center gap-2 text-[#E8315B] font-bold hover:gap-3 transition-all">
                  Learn how it works <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================== OFW TESTIMONIALS ====================== */}
      <section className="py-24 bg-[#FAFAFA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="text-[#F5C518] font-bold text-sm uppercase tracking-wider">Real Stories</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E] mt-3 mb-4">
              What OFWs Say About Us
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Thousands of OFWs have booked their dream vacations with LegaLink. Here's what they have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-white rounded-3xl p-7 border border-slate-100 hover-lift relative group"
              >
                <Quote className="w-8 h-8 text-[#E8315B]/15 absolute top-6 right-6" />
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#F5C518] text-[#F5C518]" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 mt-auto pt-5 border-t border-slate-50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8315B] to-[#C0254A] flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A2E] text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== CTA BANNER ====================== */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-[2.5rem] p-12 md:p-20 text-center overflow-hidden">
            {/* Background image */}
            <div className="absolute inset-0 z-0">
              <img src="https://images.unsplash.com/photo-1531761535209-180857e963b9?ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80" alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#E8315B]/90 to-[#C0254A]/85" />
            </div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#F5C518]/10 rounded-full blur-3xl z-[1]" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/10 rounded-full blur-3xl z-[1]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Ready to Explore Paradise?
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
                Book your dream Vietnam or Philippines trip today. Interest-free installments, all-in packages, unforgettable memories.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/packages" className="btn-gold px-10 py-4 rounded-full text-base flex items-center gap-3">
                  Browse Packages <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/contact" className="px-10 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-base border border-white/30 transition-all">
                  Talk to Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
