/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SplashScreen } from "./components/SplashScreen";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Navbar } from "./components/Navbar";
import { Hero, About, Services, WhyMe, Contact } from "./components/Sections";
import { RESUME_DATA } from "./constants";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-blue-500 selection:text-white">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      <AnimatedBackground />
      
      {!showSplash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <Services />
            <WhyMe />
            
            {/* Skills Strip */}
            <section className="py-12 border-y border-white/5 bg-white/[0.02]">
              <div className="flex overflow-hidden whitespace-nowrap gap-12 text-white/20 select-none">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex gap-12 items-center animate-marquee">
                    {Object.values(RESUME_DATA.skills).flat().map((skill, si) => (
                      <span key={si} className="text-sm font-mono tracking-widest uppercase">{skill}</span>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            <Contact />
          </main>

          <footer className="py-12 px-6 md:px-24 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/40 text-xs font-mono tracking-widest uppercase">
              © {new_Date().getFullYear()} UTKARSH TIWARI // BUILT FOR IMPACT
            </div>
            <div className="flex gap-8 text-[10px] items-center text-white/40 uppercase tracking-[0.2em]">
              <a href={`mailto:${RESUME_DATA.basics.email}`} className="hover:text-white duration-300">Email</a>
              <span className="w-1 h-1 bg-white/20 rounded-full" />
              <a href={`tel:${RESUME_DATA.basics.phone}`} className="hover:text-white duration-300">Phone</a>
            </div>
          </footer>
        </motion.div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
      `}} />
    </div>
  );
}

// Small helper for date to avoid SSR issues if any, although this is client side
function new_Date() {
  return new Date();
}
