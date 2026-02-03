"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Bot, Code, Cpu, Mail, Github, Linkedin, Sparkles, Terminal, Zap } from 'lucide-react';

export default function HighLevelPortfolio() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 1], [0, 400]);

  const skills = [
    { name: "Next.js", icon: <Code size={24} />, color: "from-blue-500 to-cyan-400" },
    { name: "AI Automation", icon: <Bot size={24} />, color: "from-purple-600 to-pink-500" },
    { name: "TypeScript", icon: <Cpu size={24} />, color: "from-orange-500 to-yellow-400" }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#020202] text-white selection:bg-purple-500/50 overflow-hidden">
      
      {/* 1. HIGH-LEVEL DEPTH BACKGROUND */}
      <div className="fixed inset-0 z-0">
        {/* Animated Stars/Particles */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>
        
        {/* Floating AI Gradients */}
        <motion.div 
          style={{ y: yRange }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px]"
        />
        <motion.div 
          style={{ y: -yRange }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"
        />
        
        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
      </div>

      {/* 2. RGB GLASS NAVBAR */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl">
        <div className="relative group">
          {/* RGB Border Animation */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 rounded-2xl blur-sm opacity-50 group-hover:opacity-100 transition duration-1000 animate-[gradient_3s_linear_infinite] bg-[length:200%_auto]"></div>
          
          <div className="relative bg-black/80 backdrop-blur-2xl rounded-2xl px-8 py-4 flex justify-between items-center border border-white/10">
            <div className="flex items-center gap-2 font-black tracking-[0.2em] text-sm">
              <Terminal size={18} className="text-purple-500" />
              <span>AI AUTOMATION<span className="text-purple-500">.</span>EXPERT</span>
            </div>
            <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {['home', 'about', 'skills', 'contact'].map((link) => (
                <a key={link} href={`#${link}`} className="hover:text-white transition-colors tracking-widest underline-offset-4 hover:underline">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex justify-center">
              <span className="px-4 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-[0.5em] text-purple-400 animate-pulse">
              strong and fast  Network Active
              </span>
            </div>
            <h1 className="text-6xl md:text-[120px] font-black leading-none tracking-tighter mb-8">
              MR <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-600">CH HASSAN HAMAD </span><br/>
              RASOOL
            </h1>
            <p className="max-w-xl mx-auto text-gray-400 font-light text-lg tracking-wide mb-10">
              Transforming businesses with autonomous agents and futuristic Next.js interfaces.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-purple-500 hover:text-white transition-all transform hover:scale-105">
                Launch Project
              </button>
              <button className="px-8 py-4 border border-white/10 rounded-lg font-bold hover:bg-white/5 transition-all">
                View Tech Stack
              </button>
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION (High Level Grid) */}
        <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
          <h2 className="text-center text-sm font-bold tracking-[1em] uppercase text-gray-500 mb-20">Current Capabilities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="relative p-1 group rounded-2xl overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-20 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative bg-[#0a0a0a] p-8 rounded-2xl h-full flex flex-col items-center">
                  <div className="mb-4 p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">{skill.icon}</div>
                  <h3 className="text-xl font-bold">{skill.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION (Modern Glass) */}
        <section id="contact" className="py-40 px-6">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-black/60 border border-white/10 p-12 rounded-[2rem] backdrop-blur-3xl">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-4xl font-black mb-6">LET'S CONNECT.</h2>
                  <p className="text-gray-400 mb-8">Ready to automate your workflow? Send a ping to the system.</p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-gray-300">
                      <Zap size={18} className="text-yellow-400" />
                      <span>Response time: &lt; 24h</span>
                    </div>
                  </div>
                </div>
                <form className="space-y-4">
                  <input placeholder="Email" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-purple-500 outline-none transition-all" />
                  <textarea placeholder="Message" rows={4} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-purple-500 outline-none transition-all"></textarea>
                  <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 font-bold rounded-xl hover:brightness-125 transition-all">
                    Initiate Sequence
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 text-center border-t border-white/5 relative z-10">
        <div className="flex justify-center gap-6 mb-4">
          <Github className="text-gray-500 hover:text-white cursor-pointer" />
          <Linkedin className="text-gray-500 hover:text-white cursor-pointer" />
        </div>
        <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
          Build Status: Stable // Next.js 14 // 2026
        </p>
      </footer>

      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}