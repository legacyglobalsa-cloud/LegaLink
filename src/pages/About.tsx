import { Users, SearchCheck, Globe2, Heart, ShieldCheck, Banknote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const values = [
    { icon: <Users className="w-7 h-7 text-[#E8315B]" />, title: "OFW Centric", desc: "Designed specifically for Overseas Filipino Workers globally, ensuring hassle-free bookings anywhere." },
    { icon: <Banknote className="w-7 h-7 text-[#F5C518]" />, title: "Flexible BNPL", desc: "First to integrate Tabby (UAE) and Tamara (GCC) for seamless 4x zero-interest installments." },
    { icon: <SearchCheck className="w-7 h-7 text-[#E8315B]" />, title: "Curated Experiences", desc: "Handpicked tropical escapes in Vietnam and the Philippines with trusted Halal hotels, Halal restaurants, and Halal kitchen partners." },
    { icon: <Globe2 className="w-7 h-7 text-[#F5C518]" />, title: "BBMG Partner", desc: "Proud supporter of the Bisita Be My Guest program by the DOT, offering huge incentives." }
  ];

  return (
    <div className="pt-24 min-h-screen bg-[#FAFAFA] pb-20">
      {/* Hero with background image */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMHRyYXZlbHxlbnwwfHx8fDE3NzMxNTQ3MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80"
            alt="" className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#E8315B]/90 to-[#C0254A]/90" />
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5C518]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-24 md:py-32 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">Linking you to the World</h1>
            <p className="text-lg text-white/75 max-w-2xl mx-auto">We connect hardworking OFWs to their dream tropical destinations in the Philippines and Vietnam with hassle-free payments.</p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#E8315B] font-bold text-sm uppercase tracking-wider">Our Story</span>
            <h2 className="text-4xl font-extrabold text-[#1A1A2E] mt-3 mb-6">Our Mission</h2>
            <p className="text-base text-slate-600 mb-6 leading-relaxed">
              LegaLink was built with a simple premise: Overseas Filipino Workers deserve stress-free vacations. We've partnered with Tabby and Tamara to let you book flights and hotels without touching your savings.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              We focus on Vietnam and the Philippines, pairing world-class beaches, rich culture, and stunning nature with trusted Halal hotels, Halal restaurants, and Halal kitchen partners for more comfortable travel.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-[#E8315B]/5 rounded-3xl transform translate-x-4 translate-y-4" />
            <img src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMHRyYXZlbHxlbnwwfHx8fDE3NzMxNTQ3MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80" alt="Friends traveling" className="rounded-3xl relative z-10 w-full h-auto shadow-xl" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="text-[#F5C518] font-bold text-sm uppercase tracking-wider">Why Us</span>
            <h2 className="text-4xl font-extrabold text-[#1A1A2E] mt-3 mb-4">Why Choose LegaLink</h2>
            <p className="text-slate-500 max-w-lg mx-auto">Built for the modern traveler, designed for the hardworking OFW.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-[#FAFAFA] rounded-3xl p-8 hover-lift border border-slate-100">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-50">{v.icon}</div>
                <h3 className="text-lg font-extrabold text-[#1A1A2E] mb-3">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa */}
      <section className="max-w-5xl mx-auto px-6 lg:px-10 py-24">
        <div className="bg-gradient-to-r from-[#FDE8EE] to-[#FEF9E7] rounded-3xl p-10 border border-[#E8315B]/10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-7 h-7 text-[#E8315B]" />
              <h3 className="text-2xl font-extrabold text-[#1A1A2E]">Visa-Free Travel Perks</h3>
            </div>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Philippine Passport holders enjoy <span className="font-extrabold text-[#1A1A2E] text-lg">21-Day Visa-Free</span> entry to Vietnam! No hidden fees, no embassy visits.
            </p>
            <p className="text-slate-500 text-sm leading-relaxed">
              Combine this with our Tabby & Tamara installments, and your trip is just a few clicks away.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl shadow-[#E8315B]/5 flex-shrink-0 text-center w-56">
            <Heart className="w-10 h-10 text-[#E8315B] mx-auto mb-3" />
            <h4 className="font-extrabold text-[#1A1A2E] text-sm">100% Secure Booking</h4>
            <p className="text-xs text-slate-400 mt-1">Verified DOT Partner</p>
          </div>
        </div>
      </section>
    </div>
  );
}
