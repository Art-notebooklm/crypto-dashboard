"use client";

import Image from "next/image";
import { PlayCircle } from "lucide-react";

export function VideoPlaceholder() {
  return (
    <div className="mt-12 mb-8 bg-secondary/30 rounded-2xl border border-white/5 p-6 shadow-xl relative overflow-hidden group">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none group-hover:bg-primary/10 transition-colors duration-500"></div>
      
      <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
        
        {/* Banner/Video Area */}
        <div className="w-full md:w-3/5 lg:w-2/3 h-64 lg:h-80 relative rounded-xl overflow-hidden border border-white/10 shadow-lg cursor-pointer flex-shrink-0 group/video">
          <Image 
            src="/video-banner.png" 
            alt="What is Blockchain & Bitcoin?" 
            fill
            className="object-cover transition-transform duration-700 group-hover/video:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 group-hover/video:bg-black/20 transition-colors duration-500"></div>
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-primary/90 text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,140,0,0.5)] transform scale-95 group-hover/video:scale-110 transition-transform duration-300">
              <PlayCircle className="w-8 h-8 ml-1" />
            </div>
          </div>
        </div>

        {/* Text/Content Area */}
        <div className="w-full md:w-2/5 lg:w-1/3 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full text-xs font-semibold mb-4 w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Crypto Basics
          </div>
          
          <h2 suppressHydrationWarning className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
            What is Blockchain & <span className="text-primary">Bitcoin?</span>
          </h2>
          
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Dive into the foundational concepts of the cryptocurrency world. Learn how decentralized ledgers work, the mechanics behind Bitcoin, and why these technologies are revolutionizing modern finance.
          </p>

          <button className="flex items-center gap-2 justify-center w-full px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium transition-all group-hover:border-primary/50">
            <PlayCircle className="w-5 h-5 text-primary" />
            <span>Watch 1-Min Primer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
