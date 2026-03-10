import { useState } from 'react';
import { Calendar, Filter, Plane, DollarSign, CheckCircle2, ArrowRight, X, MapPin, Utensils, Hotel, Camera, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

interface TourPackage {
  id: number;
  title: string;
  destination: string;
  duration: string;
  durationDays: number;
  priceOptions: string;
  priceNum: number;
  inclusions: string[];
  image: string;
  featured: boolean;
  itinerary: ItineraryDay[];
}

export default function Packages() {
  const [filterDuration, setFilterDuration] = useState('all');
  const [filterBudget, setFilterBudget] = useState('all');
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);

  const tourPackages: TourPackage[] = [
    {
      id: 1, title: "Da Nang All-in Experience", destination: "Da Nang, Vietnam",
      duration: "4 Days / 3 Nights", durationDays: 4, priceOptions: "₱19,888", priceNum: 19888,
      inclusions: ["Roundtrip Airfare", "4-Star Hotel", "Daily Breakfast", "Ba Na Hills Tour", "Airport Transfers"],
      image: "https://images.unsplash.com/photo-1643029891412-92f9a81a8c16?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      featured: true,
      itinerary: [
        { day: 1, title: "Arrival in Da Nang", activities: ["Airport pickup & hotel transfer", "Check-in at 4-star hotel", "Free time to explore My Khe Beach", "Welcome dinner at local Vietnamese restaurant"] },
        { day: 2, title: "Ba Na Hills & Golden Bridge", activities: ["Buffet breakfast at hotel", "Full-day Ba Na Hills tour", "Walk across the iconic Golden Bridge", "Explore French Village & Fantasy Park", "Cable car rides with panoramic views"] },
        { day: 3, title: "Hoi An Ancient Town", activities: ["Buffet breakfast at hotel", "Morning transfer to Hoi An", "Guided walking tour of Ancient Town", "Lantern-making workshop", "Free time for shopping & street food", "Evening return to Da Nang"] },
        { day: 4, title: "Departure", activities: ["Buffet breakfast at hotel", "Hotel check-out", "Free time for last-minute shopping", "Airport transfer for departure flight"] }
      ]
    },
    {
      id: 2, title: "Boracay Premium Getaway", destination: "Boracay, Philippines",
      duration: "3 Days / 2 Nights", durationDays: 3, priceOptions: "₱12,500", priceNum: 12500,
      inclusions: ["Flight via Caticlan", "Station 2 Resort", "Island Hopping", "Terminal Fees", "Breakfast"],
      image: "https://images.unsplash.com/photo-1567335991483-fc7088c63506?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8cGhpbGlwcGluZXMlMjBiZWFjaHxlbnwwfHx8fDE3NzMxNTQ3MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      featured: false,
      itinerary: [
        { day: 1, title: "Arrival in Boracay", activities: ["Flight to Caticlan Airport", "Boat transfer to Boracay Island", "Check-in at Station 2 beachfront resort", "Sunset walk along White Beach", "Welcome cocktail & dinner"] },
        { day: 2, title: "Island Hopping Adventure", activities: ["Buffet breakfast at resort", "Full-day island hopping tour", "Snorkeling at Crystal Cove", "Picnic lunch on Puka Beach", "Visit Magic Island cliff diving spot", "Evening free time for nightlife"] },
        { day: 3, title: "Beach Morning & Departure", activities: ["Breakfast at resort", "Free time for parasailing or jet ski (optional)", "Hotel checkout", "Boat transfer to Caticlan", "Flight back to Manila"] }
      ]
    },
    {
      id: 3, title: "Ha Long Bay Luxury Cruise", destination: "Ha Long, Vietnam",
      duration: "5 Days / 4 Nights", durationDays: 5, priceOptions: "₱25,999", priceNum: 25999,
      inclusions: ["Flights + Hanoi Hotel", "5-Star Cruise", "Meals on Board", "Kayaking", "Visa Assist"],
      image: "https://images.unsplash.com/photo-1675111066042-9baa4c343157?ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8aGElMjBsb25nJTIwYmF5fGVufDB8fHx8MTc3MzE1NDcxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      featured: true,
      itinerary: [
        { day: 1, title: "Arrival in Hanoi", activities: ["Airport pickup in Hanoi", "Check-in at 4-star hotel in Old Quarter", "Walking tour of Hanoi Old Quarter", "Street food tasting tour", "Water puppet show (optional)"] },
        { day: 2, title: "Board Ha Long Bay Cruise", activities: ["Breakfast at hotel & checkout", "Scenic drive to Ha Long Bay (3.5 hrs)", "Board 5-star luxury cruise ship", "Welcome lunch on board", "Explore Sung Sot (Surprise) Cave", "Sunset cocktails on sundeck"] },
        { day: 3, title: "Cruise Day – Kayaking & Caves", activities: ["Tai Chi session on sundeck", "Full breakfast on board", "Kayaking through Luon Cave", "Visit floating fishing village", "Cooking class: Vietnamese spring rolls", "Gala dinner on board"] },
        { day: 4, title: "Disembark & Hanoi", activities: ["Sunrise Tai Chi on deck", "Brunch on board", "Disembark and scenic return to Hanoi", "Afternoon: Temple of Literature visit", "Evening: Night market exploration"] },
        { day: 5, title: "Departure", activities: ["Breakfast at hotel", "Free time for last souvenirs", "Airport transfer for flight home"] }
      ]
    },
    {
      id: 4, title: "Palawan El Nido Adventure", destination: "Palawan, Philippines",
      duration: "4 Days / 3 Nights", durationDays: 4, priceOptions: "₱18,200", priceNum: 18200,
      inclusions: ["Roundtrip Flights", "Boutique Hotel", "Tour A & C", "Picnic Lunches", "Transfers"],
      image: "https://images.unsplash.com/photo-1654846417877-9aa89d4b8365?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8ZWwlMjBuaWRvfGVufDB8fHx8MTc3MzE1NDUzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      featured: false,
      itinerary: [
        { day: 1, title: "Arrival in El Nido", activities: ["Flight to Puerto Princesa or El Nido (Lio)", "Van transfer to El Nido town (if PPQ)", "Check-in at boutique hotel", "Sunset at Las Cabañas Beach", "Welcome seafood dinner"] },
        { day: 2, title: "Tour A – Big & Small Lagoon", activities: ["Breakfast at hotel", "Full-day Tour A by boat", "Kayak through Big Lagoon", "Swim in Small Lagoon", "Snorkel at Shimizu Island", "Picnic lunch on Secret Lagoon beach"] },
        { day: 3, title: "Tour C – Hidden Beaches", activities: ["Breakfast at hotel", "Full-day Tour C by boat", "Explore Hidden Beach", "Snorkel at Matinloc Shrine", "Visit Secret Beach", "Helicopter Island picnic lunch", "Star Garden coral snorkeling"] },
        { day: 4, title: "Morning Chill & Departure", activities: ["Breakfast at hotel", "Morning dip at Nacpan Beach (optional)", "Hotel checkout", "Transfer to airport for departure"] }
      ]
    }
  ];

  const filteredPackages = tourPackages.filter(pkg => {
    let matchDur = true, matchBudg = true;
    if (filterDuration === 'short') matchDur = pkg.durationDays <= 3;
    if (filterDuration === 'medium') matchDur = pkg.durationDays === 4;
    if (filterDuration === 'long') matchDur = pkg.durationDays >= 5;
    if (filterBudget === 'budget') matchBudg = pkg.priceNum < 15000;
    if (filterBudget === 'standard') matchBudg = pkg.priceNum >= 15000 && pkg.priceNum <= 20000;
    if (filterBudget === 'premium') matchBudg = pkg.priceNum > 20000;
    return matchDur && matchBudg;
  });

  const filterTags = [
    { id: 'all', label: 'All Packages' },
    { id: 'short', label: '≤ 3 Days' },
    { id: 'medium', label: '4 Days' },
    { id: 'long', label: '5+ Days' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-[#FAFAFA] pb-20">
      {/* Header Banner */}
      <div className="relative bg-[#1A1A2E] py-24 px-6 overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1548957175-84f0f9af659e?ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMHRyYXZlbHxlbnwwfHx8fDE3NzMxNTQ3MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/60 via-transparent to-[#1A1A2E]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8315B]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F5C518]/10 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-block text-[#F5C518] font-bold text-sm uppercase tracking-wider mb-4">All-in Packages</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Unbeatable Tour Packages</h1>
          <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">Flights, hotels, tours — all bundled. Book today, pay in installments.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-white/10 text-white border border-white/15 px-5 py-2 rounded-full backdrop-blur text-sm flex items-center gap-2 font-medium">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" /> Real-time Availability
            </span>
            <span className="bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/20 px-5 py-2 rounded-full text-sm font-bold tracking-wide">
              TABBY & TAMARA ACCEPTED
            </span>
          </div>
        </div>
      </div>

      {/* Filter Strip */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 -mt-6 relative z-10 mb-10">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500 font-semibold shrink-0">
            <Filter className="w-4 h-4 text-[#E8315B]" /> Duration:
          </div>
          <div className="flex flex-wrap gap-2 flex-1">
            {filterTags.map(tag => (
              <button
                key={tag.id}
                onClick={() => setFilterDuration(tag.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  filterDuration === tag.id
                    ? 'bg-[#E8315B] text-white shadow-md shadow-[#E8315B]/20'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500 font-semibold shrink-0"><DollarSign className="w-4 h-4 inline text-[#F5C518]" /> Budget:</span>
            <select
              value={filterBudget}
              onChange={(e) => setFilterBudget(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#E8315B] transition-colors font-medium"
            >
              <option value="all">Any</option>
              <option value="budget">Under ₱15k</option>
              <option value="standard">₱15k – ₱20k</option>
              <option value="premium">Over ₱20k</option>
            </select>
          </div>
        </div>
      </div>

      {/* Package Cards */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {filteredPackages.length === 0 ? (
          <div className="bg-white p-20 text-center rounded-3xl border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-300">No packages match</h3>
            <p className="text-slate-400 mt-2 text-sm">Try adjusting your filters.</p>
            <button onClick={() => { setFilterBudget('all'); setFilterDuration('all'); }} className="mt-6 btn-brand px-8 py-3 rounded-full text-sm">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPackages.map((pkg, i) => (
              <motion.div key={pkg.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`bg-white rounded-3xl overflow-hidden border ${pkg.featured ? 'border-[#E8315B]/15 ring-1 ring-[#E8315B]/10' : 'border-slate-100'} shadow-sm hover-lift group flex flex-col`}>

                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  {pkg.featured && (
                    <div className="absolute top-4 left-4 bg-[#E8315B] text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-[#E8315B]/30">
                      Best Seller
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className="bg-white/90 backdrop-blur text-[#1A1A2E] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Plane className="w-3 h-3 text-[#E8315B]" /> All-in
                    </span>
                    <span className="bg-white/90 backdrop-blur text-[#1A1A2E] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-[#F5C518]" /> {pkg.duration}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-white/95 backdrop-blur rounded-xl px-4 py-2 text-right">
                      <p className="text-[9px] text-slate-400 font-bold tracking-wider uppercase">From</p>
                      <p className="text-xl font-extrabold text-[#1A1A2E] leading-tight">{pkg.priceOptions}</p>
                      <p className="text-[9px] text-[#E8315B] font-bold">or 4× ₱{Math.round(pkg.priceNum / 4).toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h2 className="text-lg font-extrabold text-[#1A1A2E] mb-1">{pkg.title}</h2>
                    <p className="text-[#E8315B] font-semibold text-xs flex items-center gap-1"><MapPin className="w-3 h-3" /> {pkg.destination}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 gap-x-3 mb-6 flex-grow">
                    {pkg.inclusions.map((inc, j) => (
                      <span key={j} className="flex items-center gap-1.5 text-xs text-slate-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F5C518] shrink-0" /> {inc}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-auto">
                    <button className="flex-1 btn-brand py-3 rounded-xl text-sm flex items-center justify-center gap-2">
                      Book Now <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSelectedPackage(pkg)}
                      className="px-5 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 hover:border-[#E8315B]/20 hover:text-[#E8315B] transition-all text-sm flex items-center gap-1.5"
                    >
                      Itinerary <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ==================== ITINERARY MODAL ==================== */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedPackage(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#1A1A2E]/60 backdrop-blur-sm" />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header with Image */}
              <div className="relative h-48 shrink-0">
                <img src={selectedPackage.image} alt={selectedPackage.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/40 to-transparent" />
                <button
                  onClick={() => setSelectedPackage(null)}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <h2 className="text-2xl font-extrabold text-white mb-1">{selectedPackage.title}</h2>
                  <div className="flex items-center gap-3 text-white/80 text-xs">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {selectedPackage.destination}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {selectedPackage.duration}</span>
                    <span className="font-extrabold text-[#F5C518]">{selectedPackage.priceOptions}</span>
                  </div>
                </div>
              </div>

              {/* Itinerary Timeline */}
              <div className="overflow-y-auto flex-1 p-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Day-by-Day Itinerary</h3>
                <div className="space-y-0">
                  {selectedPackage.itinerary.map((day, idx) => (
                    <div key={day.day} className="relative flex gap-5">
                      {/* Timeline Line */}
                      <div className="flex flex-col items-center shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold shrink-0 ${
                          idx === 0 ? 'bg-[#E8315B] text-white' : 'bg-[#FDE8EE] text-[#E8315B]'
                        }`}>
                          {day.day}
                        </div>
                        {idx < selectedPackage.itinerary.length - 1 && (
                          <div className="w-0.5 flex-1 bg-slate-100 my-1" />
                        )}
                      </div>
                      {/* Content */}
                      <div className="pb-8 flex-1 min-w-0">
                        <h4 className="font-extrabold text-[#1A1A2E] text-base mb-3">{day.title}</h4>
                        <div className="space-y-2">
                          {day.activities.map((act, j) => {
                            const icon = act.toLowerCase().includes('breakfast') || act.toLowerCase().includes('lunch') || act.toLowerCase().includes('dinner') || act.toLowerCase().includes('meal') || act.toLowerCase().includes('food')
                              ? <Utensils className="w-3 h-3 text-[#F5C518] shrink-0 mt-0.5" />
                              : act.toLowerCase().includes('hotel') || act.toLowerCase().includes('check')
                              ? <Hotel className="w-3 h-3 text-[#E8315B] shrink-0 mt-0.5" />
                              : <Camera className="w-3 h-3 text-slate-300 shrink-0 mt-0.5" />;
                            return (
                              <div key={j} className="flex items-start gap-2 text-sm text-slate-600">
                                {icon}
                                <span>{act}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="border-t border-slate-100 p-6 flex items-center gap-4 shrink-0 bg-[#FAFAFA]">
                <div className="flex-1">
                  <p className="text-xs text-slate-400">Total package from</p>
                  <p className="text-2xl font-extrabold text-[#1A1A2E]">{selectedPackage.priceOptions}</p>
                  <p className="text-[10px] text-[#E8315B] font-bold">or 4× ₱{Math.round(selectedPackage.priceNum / 4).toLocaleString()}/month</p>
                </div>
                <button className="btn-brand px-8 py-3.5 rounded-xl text-sm flex items-center gap-2">
                  Book This Package <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
