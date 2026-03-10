import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="pt-24 min-h-screen bg-[#FAFAFA] pb-20 relative">
      {/* Hero */}
      <div className="relative bg-[#1A1A2E] py-20 px-6 overflow-hidden text-center mb-12">
        <div className="absolute inset-0 z-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMHRyYXZlbHxlbnwwfHx8fDE3NzMxNTQ3MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/60 to-[#1A1A2E]" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-[#F5C518] font-bold text-sm uppercase tracking-wider mb-3 inline-block">We'd love to hear from you</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Get in Touch</h1>
          <p className="text-slate-400 max-w-lg mx-auto">Have questions about packages or installments? Send us a message and we'll reply within 24 hours.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#1A1A2E] mb-8">Send a Message</h2>
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">First Name</label>
                  <input type="text" className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8315B]/30 focus:border-[#E8315B] transition-all text-sm" placeholder="Juan" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">Last Name</label>
                  <input type="text" className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8315B]/30 focus:border-[#E8315B] transition-all text-sm" placeholder="Dela Cruz" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">Email Address</label>
                <input type="email" className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8315B]/30 focus:border-[#E8315B] transition-all text-sm" placeholder="juan@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">Your Message</label>
                <textarea rows={5} className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E8315B]/30 focus:border-[#E8315B] transition-all resize-none text-sm" placeholder="I have a question about the Da Nang package..." />
              </div>
              <button type="button" className="btn-brand py-4 px-8 rounded-xl w-full flex justify-center items-center gap-2 text-sm">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Contact info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-extrabold text-[#1A1A2E] mb-6">Contact Info</h3>
            <div className="space-y-5">
              {[
                { icon: <MapPin className="text-[#E8315B] w-5 h-5" />, label: "Saudi Arabia Office", val: "Near Al Mutlaq Hotel King Abdulaziz Rd Kingdom of Saudi Arabia" },
                { icon: <Phone className="text-[#E8315B] w-5 h-5" />, label: "Phone", val: "+966 50 360 2359" },
                { icon: <Mail className="text-[#E8315B] w-5 h-5" />, label: "Email", val: "info@legacyglobalsa.com" },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="bg-[#FDE8EE] p-3 rounded-xl shrink-0">{c.icon}</div>
                  <div><p className="font-bold text-[#1A1A2E] text-sm">{c.label}</p><p className="text-slate-500 text-xs leading-relaxed">{c.val}</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* Office hours */}
          <div className="bg-gradient-to-br from-[#1A1A2E] to-[#2D2D4E] p-8 rounded-3xl text-white">
            <h3 className="text-lg font-extrabold mb-4">Office Hours</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Mon – Fri</span><span className="font-bold">9:00 AM – 6:00 PM</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Saturday</span><span className="font-bold">10:00 AM – 4:00 PM</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Sunday</span><span className="text-slate-500">Closed</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Chatbot */}
      <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 btn-brand p-4 rounded-full shadow-2xl shadow-[#E8315B]/40 flex gap-2 items-center">
        <MessageCircle className="w-6 h-6" />
        <span className="font-bold text-sm pr-2 hidden sm:block">Chat with us</span>
      </motion.button>
    </div>
  );
}
