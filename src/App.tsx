/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 font-sans selection:bg-blue-100 overflow-hidden">
      {/* Illustration Area */}
      <div className="relative w-full max-w-[440px] h-[300px] flex items-center justify-center mb-6">
        
        {/* Left Plug (Female Socket) */}
        <motion.div
          animate={{ 
            y: [-8, 8, -8],
            rotate: [-1, 1, -1] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute left-[5%] md:left-[10%] top-[15%] z-20"
        >
          <div className="relative">
            {/* Cord - Left */}
            <svg
              width="200"
              height="60"
              viewBox="0 0 200 60"
              fill="none"
              className="absolute right-[90%] top-1/2 -translate-y-1/2 opacity-20 md:opacity-100"
            >
              <path
                d="M0 30C50 30 70 10 200 35"
                stroke="#E0E0E0"
                strokeWidth="14"
                strokeLinecap="round"
              />
            </svg>

            {/* Socket Head */}
            <div className="w-[120px] h-[85px] bg-[#E0E0E0] rounded-[30px] flex items-center justify-center relative shadow-[inset_0_-4px_8px_rgba(0,0,0,0.05)] overflow-hidden">
              {/* Subtle top light */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
              
              {/* Holes */}
              <div className="flex gap-4">
                <div className="w-[18px] h-[18px] bg-[#BDBDBD] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]" />
                <div className="w-[18px] h-[18px] bg-[#BDBDBD] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]" />
              </div>
            </div>

            {/* Shadow - Left */}
            <motion.div 
              animate={{ 
                scale: [1, 1.15, 1], 
                opacity: [0.1, 0.15, 0.1],
                x: [-5, 5, -5]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[110px] h-4 bg-black blur-xl rounded-full -z-10" 
            />
          </div>
        </motion.div>

        {/* Right Plug (Male) */}
        <motion.div
          animate={{ 
            y: [8, -8, 8],
            rotate: [1, -1, 1] 
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute right-[5%] md:right-[15%] top-[40%] z-20"
        >
          <div className="relative flex items-center">
            {/* Pins */}
            <div className="flex flex-col gap-6 -mr-2">
              <div className="w-8 h-4 bg-[#F0F0F0] rounded-l-lg shadow-sm" />
              <div className="w-8 h-4 bg-[#F0F0F0] rounded-l-lg shadow-sm" />
            </div>

            {/* Plug Head */}
            <div className="w-[105px] h-[75px] bg-[#F0F0F0] rounded-[24px] relative shadow-[inset_0_-2px_4px_rgba(0,0,0,0.05)] overflow-hidden">
              {/* Subtle light */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/[0.02]" />
            </div>

            {/* Cord - Right */}
            <svg
              width="240"
              height="140"
              viewBox="0 0 240 140"
              fill="none"
              className="absolute left-[90%] top-1/2 -translate-y-1/2 opacity-20 md:opacity-100"
            >
              <path
                d="M0 70C60 70 80 130 140 130C200 130 210 80 240 0"
                stroke="#F2F2F2"
                strokeWidth="14"
                strokeLinecap="round"
              />
            </svg>

            {/* Shadow - Right */}
            <motion.div 
              animate={{ 
                scale: [1.15, 1, 1.15], 
                opacity: [0.15, 0.1, 0.15],
                x: [5, -5, 5]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[100px] h-4 bg-black blur-xl rounded-full -z-10" 
            />
          </div>
        </motion.div>
      </div>

      {/* Text Content */}
      <div className="text-center z-30 px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[22px] md:text-[24px] font-bold text-[#202124] mb-3 tracking-tight"
        >
          Connection lost...
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[15px] md:text-[16px] text-[#5f6368] mb-12 max-w-xs mx-auto leading-normal"
        >
          Looks like you have no internet connection.
        </motion.p>
        
        <motion.a
          href="https://rzp.io/rzp/XumvOFz"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02, backgroundColor: "#1557B0" }}
          whileTap={{ scale: 0.98 }}
          className="inline-block bg-[#1A73E8] text-white text-[15px] font-medium px-12 py-3 rounded-full transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-100"
        >
          Renew Now
        </motion.a>
      </div>

      {/* Decorative background flair (Optional but adds to the look) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <svg width="100%" height="100%">
          <pattern id="dotPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dotPattern)" />
        </svg>
      </div>
    </div>
  );
}
