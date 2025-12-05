import React from 'react';
import { TreeState } from '../types';

interface OverlayProps {
  currentState: TreeState;
  onToggle: (state: TreeState) => void;
}

export const Overlay: React.FC<OverlayProps> = ({ currentState, onToggle }) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-10">
      
      {/* Header */}
      <header className="flex flex-col items-center pt-4 opacity-0 animate-fade-in-down" style={{ animationFillMode: 'forwards' }}>
        <h1 className="font-display text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-b from-[#FDD017] to-[#B8860B] drop-shadow-lg tracking-wider text-center">
          THE GRAND TREE
        </h1>
        <div className="h-0.5 w-24 bg-[#D4AF37] mt-3 mb-2 shadow-[0_0_15px_#D4AF37]"></div>
        <p className="font-luxury text-[#D4AF37] text-xs md:text-sm tracking-[0.3em] uppercase opacity-80">
          A Luxury Holiday Experience
        </p>
      </header>

      {/* Controls */}
      <footer className="flex justify-center pb-8 pointer-events-auto">
        <button
          onClick={() => onToggle(currentState === TreeState.FORMED ? TreeState.CHAOS : TreeState.FORMED)}
          className={`
            relative overflow-hidden group
            px-10 py-3
            border border-[#D4AF37] 
            font-luxury text-sm md:text-base tracking-widest font-bold
            transition-all duration-500 ease-out
            ${currentState === TreeState.FORMED 
              ? 'bg-[#D4AF37] text-[#023020] shadow-[0_0_40px_rgba(212,175,55,0.6)]' 
              : 'bg-transparent text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'}
          `}
        >
          <span className="relative z-10">
            {currentState === TreeState.FORMED ? 'UNLEASH CHAOS' : 'ASSEMBLE MAJESTY'}
          </span>
          {/* Shine effect */}
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover:animate-shine" />
        </button>
      </footer>

      {/* Styles for simple custom animations */}
      <style>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .animate-shine {
          animation: shine 1s;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 1.5s ease-out;
        }
      `}</style>
    </div>
  );
};