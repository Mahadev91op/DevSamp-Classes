"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// --- STAT CARD (Light Blue Theme) ---
const StatCard = ({ number, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, rotateX: 10 }}
    whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
    whileHover={{ y: -5, scale: 1.05 }}
    viewport={{ once: true }}
    transition={{ type: "spring", stiffness: 200, damping: 20, delay }}
    className="relative group flex flex-col items-center justify-center p-4 md:p-5 rounded-2xl overflow-hidden cursor-pointer bg-white border border-blue-100"
  >
    {/* Card Background & Effects */}
    <div className="absolute inset-0 bg-white backdrop-blur-xl border border-blue-100 rounded-2xl z-0 transition-all duration-500 group-hover:border-blue-400 group-hover:bg-blue-50"></div>
    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-50/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] z-0"></div>
    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-blue-400/20 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>

    {/* Content */}
    <h3 className="relative z-10 text-3xl md:text-4xl font-black text-slate-800 mb-1 tracking-tight group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
      <span className="bg-clip-text text-transparent bg-gradient-to-b from-blue-600 to-blue-900 group-hover:from-blue-500 group-hover:to-indigo-700 transition-all duration-300">
        {number}
      </span>
    </h3>
    <p className="relative z-10 text-slate-500 text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold group-hover:text-blue-700 transition-colors">
      {label}
    </p>
  </motion.div>
);

// --- VALUE CARD (Light Blue) ---
const ValueCard = ({ icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100"
  >
    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200 flex-shrink-0 shadow-[0_0_15px_-5px_rgba(37,99,235,0.3)]">
      {icon}
    </div>
    <div>
      <h4 className="text-slate-800 font-bold text-base mb-0.5">{title}</h4>
      <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

export default function AboutSection() {
  const ref = useRef(null);

  return (
    <section className="relative py-12 md:py-20 bg-gradient-to-b from-white to-blue-50/50 overflow-hidden flex items-center justify-center min-h-[90vh] md:min-h-[80vh]" id="about">
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f608_1px,transparent_1px),linear-gradient(to_bottom,#3b82f608_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-100/40 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-100/40 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* LEFT SIDE: Content */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-3 py-1 border border-blue-200 rounded-full bg-blue-50 backdrop-blur-md"
            >
              <span className="text-[10px] md:text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                About LearnR
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black text-slate-900 leading-tight"
            >
              Revolutionizing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 drop-shadow-sm">Computer Learning</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-sm md:text-base leading-relaxed border-l-4 border-blue-400 pl-4 bg-gradient-to-r from-blue-50 to-transparent py-2 rounded-r-lg"
            >
              We blend AI technology with proven methods to create a fast, fun, and effective computer learning experience for all skill levels.
            </motion.p>

            <div className="space-y-3 pt-2">
              <ValueCard 
                delay={0.3}
                icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                title="Fast & Effective"
                desc="AI-driven algorithms adapt to your speed, ensuring you master computer concepts faster."
              />
              <ValueCard 
                 delay={0.4}
                 icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
                 title="Community Driven"
                 desc="Join thousands of learners in a supportive environment to practice coding and grow your IT skills."
              />
            </div>
          </div>

          {/* RIGHT SIDE: Visuals & Stats */}
          <div className="relative">
            {/* Background for Cards Area */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/30 to-transparent rounded-[2.5rem] border border-blue-100 opacity-50 rotate-3 scale-105 pointer-events-none"></div>
            
            {/* 4 Cards Grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 relative z-10">
              <StatCard number="50K+" label="Active Learners" delay={0.2} />
              <StatCard number="120+" label="IT Courses" delay={0.3} />
              <StatCard number="4.9" label="App Rating" delay={0.4} />
              <StatCard number="24/7" label="AI Support" delay={0.5} />
            </div>

            {/* Quote Box */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               whileInView={{ opacity: 1, scale: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.6 }}
               className="mt-6 p-5 bg-white border border-blue-100 rounded-2xl relative overflow-hidden shadow-xl shadow-blue-100/50"
            >
               <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-400/10 rounded-full blur-xl"></div>
               <p className="text-sm md:text-base font-serif italic text-slate-600 relative z-10 leading-relaxed">
                 "The computer was born to solve problems that did not exist before."
               </p>
               <div className="flex items-center gap-3 mt-3 border-t border-blue-100 pt-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center font-bold text-white text-xs shadow-lg">B</div>
                  <span className="text-xs font-bold text-slate-700 tracking-wide">Bill Gates</span>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}