import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Camera, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Destinations() {
  const [activeTab, setActiveTab] = useState<'vietnam' | 'philippines'>('vietnam');
  const [activeView, setActiveView] = useState<'gallery' | 'map'>('gallery');

  const vietnamDestinations = [
    {
      id: "halong", title: "Ha Long Bay", subtitle: "UNESCO World Heritage Site",
      desc: "Thousands of limestone karsts and isles rising from emerald waters. Cruise overnight and kayak through hidden caves.",
      lat: 20.9101, lng: 107.1839,
      images: [
        "https://images.unsplash.com/photo-1573270689103-d7a4e42b609a?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://plus.unsplash.com/premium_photo-1692731798026-19776d12132a?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1697850084120-4896a446a04d?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: "ninhbinh", title: "Ninh Binh", subtitle: "The Inland Ha Long Bay",
      desc: "Spectacular landscape of limestone karst peaks permeated with lush green valleys and tranquil rivers.",
      lat: 20.2506, lng: 105.9745,
      images: [
        "https://images.unsplash.com/photo-1656692197297-cb1340b4d538?ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8bmluaCUyMGJpbmh8ZW58MHx8fHwxNzczMTU0NTM4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1531737212413-667205e1cda7?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8bmluaCUyMGJpbmh8ZW58MHx8fHwxNzczMTU0NTM4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://plus.unsplash.com/premium_photo-1692731797858-bc29d2a2d6df?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8bmluaCUyMGJpbmh8ZW58MHx8fHwxNzczMTU0NTM4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: "danang", title: "Da Nang & Hoi An", subtitle: "Coastal Hub & Lantern City",
      desc: "Beautiful sandy beaches, Ba Na Hills golden bridge, and the magical lantern-lit streets of ancient Hoi An.",
      lat: 16.0544, lng: 108.2022,
      images: [
        "https://images.unsplash.com/photo-1625396836163-80c0d3d7eb86?ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1676836186628-7a2786e4c9a3?ixid=M3wxMjA3fDB8MXxzZWFyY2h8OHx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80"
      ]
    }
  ];

  const philippinesDestinations = [
    {
      id: "boracay", title: "Boracay Island", subtitle: "World's Best White Sand",
      desc: "A small island world-renowned for its stunning resorts, crystal-clear waters and vibrant nightlife.",
      lat: 11.9674, lng: 121.9248,
      images: [
        "https://images.unsplash.com/photo-1531761535209-180857e963b9?ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1695051702427-1c24ce3682e7?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NHx8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://plus.unsplash.com/premium_photo-1707028749325-1c3f48c15cee?ixid=M3wxMjA3fDB8MXxzZWFyY2h8NXx8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: "palawan", title: "Palawan (El Nido)", subtitle: "The Last Ecological Frontier",
      desc: "Untamed nature, crystal-clear waters, dramatic limestone cliffs and hidden lagoons waiting to be explored.",
      lat: 11.1784, lng: 119.5126,
      images: [
        "https://plus.unsplash.com/premium_photo-1697729411638-574c00ef7b2a?ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8cGFsYXdhbnxlbnwwfHx8fDE3NzMxNTQ1NDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8cGFsYXdhbnxlbnwwfHx8fDE3NzMxNTQ1NDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1531761535209-180857e963b9?ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8cGFsYXdhbnxlbnwwfHx8fDE3NzMxNTQ1NDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80"
      ]
    },
    {
      id: "davao", title: "Davao & Samal Island", subtitle: "Crown Jewel of Mindanao",
      desc: "Mount Apo trekking, lush wildlife sanctuaries, and pristine diving spots in a tropical setting.",
      lat: 7.0731, lng: 125.6128,
      images: [
        "https://images.unsplash.com/photo-1586768798120-95597acaa6e3?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Nnx8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1517971053567-8bde93bc6a58?ixid=M3wxMjA3fDB8MXxzZWFyY2h8N3x8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80"
      ]
    }
  ];

  const currentData = activeTab === 'vietnam' ? vietnamDestinations : philippinesDestinations;

  // Map bounds for OpenStreetMap embed
  const mapConfig = {
    vietnam: { bbox: '104.5,8.0,110.0,23.5', center: '16.0,106.5' },
    philippines: { bbox: '116.0,5.0,127.0,20.0', center: '12.5,121.5' }
  };

  return (
    <div className="pt-24 min-h-screen bg-[#FAFAFA] pb-20">
      {/* Hero with background image */}
      <div className="relative bg-[#1A1A2E] py-24 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src={activeTab === 'vietnam'
              ? "https://images.unsplash.com/photo-1573270689103-d7a4e42b609a?auto=format&fit=crop&w=1920&q=80"
              : "https://images.unsplash.com/photo-1531761535209-180857e963b9?auto=format&fit=crop&w=1920&q=80"}
            alt="" className="w-full h-full object-cover transition-opacity duration-700"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/50 via-[#1A1A2E]/70 to-[#1A1A2E]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8315B]/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F5C518]/8 rounded-full blur-3xl" />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative z-10 px-6">
          <span className="text-[#F5C518] font-bold text-sm uppercase tracking-wider">Discover Beauty</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-3 mb-6">
            Explore Our Destinations
          </h1>
          <p className="text-base text-slate-400 max-w-xl mx-auto">
            Breathtaking landscapes, white-sand beaches, and rich cultural heritage across Vietnam and the Philippines.
          </p>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-3 mt-10">
            <button
              onClick={() => setActiveTab('vietnam')}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'vietnam'
                  ? 'bg-[#E8315B] text-white shadow-lg shadow-[#E8315B]/25'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/10'
              }`}
            >
              🇻🇳 Vietnam
            </button>
            <button
              onClick={() => setActiveTab('philippines')}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'philippines'
                  ? 'bg-[#F5C518] text-[#2D2D2D] shadow-lg shadow-[#F5C518]/25'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/10'
              }`}
            >
              🇵🇭 Philippines
            </button>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-12">
        {/* View Toggle */}
        <div className="flex justify-end mb-8 gap-2">
          <button onClick={() => setActiveView('gallery')}
            className={`p-3 rounded-xl transition-all flex items-center gap-2 text-sm font-semibold ${
              activeView === 'gallery' ? 'bg-[#1A1A2E] text-white shadow-md' : 'bg-white text-slate-400 hover:bg-slate-100 border border-slate-100'
            }`}>
            <ImageIcon className="w-4 h-4" /> Gallery
          </button>
          <button onClick={() => setActiveView('map')}
            className={`p-3 rounded-xl transition-all flex items-center gap-2 text-sm font-semibold ${
              activeView === 'map' ? 'bg-[#1A1A2E] text-white shadow-md' : 'bg-white text-slate-400 hover:bg-slate-100 border border-slate-100'
            }`}>
            <MapPin className="w-4 h-4" /> Map
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeView === 'gallery' ? (
            <motion.div key={activeTab + 'gallery'} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} className="space-y-12">
              {currentData.map((dest) => (
                <div key={dest.id} id={dest.id} className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-slate-100 hover-lift">
                  <div className="flex flex-col md:flex-row gap-6 items-start mb-8">
                    <div className="bg-gradient-to-br from-[#E8315B]/10 to-[#F5C518]/10 p-4 rounded-2xl">
                      <Camera className="w-7 h-7 text-[#E8315B]" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-1">{dest.title}</h2>
                      <h4 className="text-[#E8315B] font-bold text-sm tracking-wide mb-3">{dest.subtitle}</h4>
                      <p className="text-slate-500">{dest.desc}</p>
                    </div>
                    <Link to="/packages" className="hidden md:flex items-center gap-2 btn-brand px-6 py-3 rounded-full text-sm shrink-0">
                      Book Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {dest.images.map((img, idx) => (
                      <div key={idx} className={`rounded-2xl overflow-hidden group cursor-pointer ${idx === 0 ? 'md:col-span-2 md:row-span-2 h-[420px]' : 'h-[200px]'}`}>
                        <img src={img} alt={dest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div key={activeTab + 'map'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="space-y-6">
              {/* Interactive OpenStreetMap */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
                <iframe
                  title={`${activeTab} Map`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${mapConfig[activeTab].bbox}&layer=mapnik`}
                  className="w-full h-[500px] border-0"
                  loading="lazy"
                />
              </div>

              {/* Location pins list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentData.map((dest) => (
                  <a
                    key={dest.id}
                    href={`https://www.openstreetmap.org/?mlat=${dest.lat}&mlon=${dest.lng}#map=11/${dest.lat}/${dest.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover-lift flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                      <img src={dest.images[0]} alt={dest.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-extrabold text-[#1A1A2E] text-sm group-hover:text-[#E8315B] transition-colors">{dest.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{dest.subtitle}</p>
                      <p className="text-[10px] text-[#E8315B] font-bold mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> View on Map →
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
