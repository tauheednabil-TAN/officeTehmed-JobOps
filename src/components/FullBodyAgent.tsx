import React from "react";
import { Agent } from "../types";

interface FullBodyAgentProps {
  agent: Agent;
  isSelected: boolean;
  isNightMode: boolean;
}

export default function FullBodyAgent({ agent, isSelected, isNightMode }: FullBodyAgentProps) {
  const isMoving = agent.gridX !== agent.targetX || agent.gridY !== agent.targetY;
  
  // Custom outfits, hair, facial features for nostalgic sitcom aesthetic
  const renderAgentBody = () => {
    switch (agent.id) {
      case "michael":
        return (
          <div className="flex flex-col items-center relative select-none">
            {/* Hair - Combed-back black hair */}
            <div className="absolute -top-[11px] left-1/2 -translate-x-1/2 w-5.5 h-3.5 bg-zinc-800 border-2 border-black rounded-t-md z-10 flex overflow-hidden">
              <div className="w-1 h-full bg-zinc-700"></div>
              <div className="w-full h-full"></div>
            </div>

            {/* Head - Skin color */}
            <div className="w-5 h-5 bg-[#FEE2E2] border-2 border-black rounded-md relative flex items-center justify-center z-10 shadow-sm">
              {/* Face details */}
              <div className="absolute top-1.5 left-1 w-1 h-1 bg-black rounded-full"></div>
              <div className="absolute top-1.5 right-1 w-1 h-1 bg-black rounded-full"></div>
              {/* Smile */}
              <div className="absolute bottom-1 w-2.5 h-1 border-b border-black rounded-b-full"></div>
            </div>

            {/* Torso - Grey/charcoal suit jacket, white shirt, dark blue tie */}
            <div className="w-6 h-6 bg-slate-600 border-2 border-black rounded-b-sm relative flex flex-col items-center z-20 -mt-[2px] overflow-hidden">
              {/* White collar V overlay */}
              <div className="absolute top-0 w-3 h-2 bg-white clip-path-v border-b border-black flex justify-center">
                {/* Royal blue tie */}
                <div className="w-1 h-4 bg-blue-600 border-x border-b border-black"></div>
              </div>
              {/* Suit lapels */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-700 border-r border-black"></div>
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-slate-700 border-l border-black"></div>
            </div>

            {/* Lower Body - Dark grey trousers */}
            <div className="w-5 h-2.5 flex justify-between px-0.5 -mt-[2px] z-10">
              <div className="w-1.5 h-full bg-slate-800 border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-black rounded-b-sm"></div> {/* Shoe */}
              </div>
              <div className="w-1.5 h-full bg-slate-800 border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-black rounded-b-sm"></div> {/* Shoe */}
              </div>
            </div>
          </div>
        );

      case "dwight":
        return (
          <div className="flex flex-col items-center relative select-none">
            {/* Hair - Perfect middle-parted light brown hair */}
            <div className="absolute -top-[12px] left-1/2 -translate-x-1/2 w-6 h-3.5 bg-amber-800 border-2 border-black rounded-t-md z-10">
              {/* Middle parting line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-black -translate-x-1/2"></div>
            </div>

            {/* Head - Skin color */}
            <div className="w-5 h-5 bg-[#FFF1F2] border-2 border-black rounded-md relative flex items-center justify-center z-10 shadow-sm">
              {/* Dwight's iconic metal-rimmed aviator glasses */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center gap-[1px] z-20">
                <div className="w-1.5 h-1.5 border border-amber-500 bg-amber-100/30 rounded-sm"></div>
                <div className="w-[3px] h-[1px] bg-amber-500"></div>
                <div className="w-1.5 h-1.5 border border-amber-500 bg-amber-100/30 rounded-sm"></div>
              </div>
              {/* Eyes */}
              <div className="absolute top-1.5 left-1 w-1 h-1 bg-black rounded-full opacity-60"></div>
              <div className="absolute top-1.5 right-1 w-1 h-1 bg-black rounded-full opacity-60"></div>
              {/* Unimpressed mouth */}
              <div className="absolute bottom-1 w-2 h-0.5 bg-black"></div>
            </div>

            {/* Torso - Mustard yellow short-sleeve button down, dark brown tie */}
            <div className="w-6 h-6 bg-yellow-500 border-2 border-black rounded-b-sm relative flex flex-col items-center z-20 -mt-[2px] overflow-hidden">
              {/* White undershirt slice at the very top neck */}
              <div className="absolute top-0 w-2.5 h-1.5 bg-[#FFFBEB] flex justify-center">
                {/* Brown tie */}
                <div className="w-[3px] h-4 bg-[#78350F] border-x border-b border-black"></div>
              </div>
              {/* Short sleeves visual seam */}
              <div className="absolute left-0 top-1 w-0.5 h-2 bg-yellow-600"></div>
              <div className="absolute right-0 top-1 w-0.5 h-2 bg-yellow-600"></div>
            </div>

            {/* Lower Body - Dark brown pants */}
            <div className="w-5 h-2.5 flex justify-between px-0.5 -mt-[2px] z-10">
              <div className="w-1.5 h-full bg-[#3F2F2F] border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-zinc-900 rounded-b-sm"></div> {/* Shoe */}
              </div>
              <div className="w-1.5 h-full bg-[#3F2F2F] border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-zinc-900 rounded-b-sm"></div> {/* Shoe */}
              </div>
            </div>
          </div>
        );

      case "jim":
        return (
          <div className="flex flex-col items-center relative select-none">
            {/* Hair - Floppy, messy 90s floppy brown hair */}
            <div className="absolute -top-[12px] -left-1/2 translate-x-[45%] w-6.5 h-4 bg-[#7C2D12] border-2 border-black rounded-t-xl z-10 flex overflow-hidden">
              {/* Messy texture bumps */}
              <div className="absolute top-0 right-1 w-1.5 h-1 bg-black/10 rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-1.5 h-1.5 bg-black/20 rounded-full"></div>
            </div>

            {/* Head - Skin color */}
            <div className="w-5 h-5 bg-[#FDF2F8] border-2 border-black rounded-md relative flex items-center justify-center z-10 shadow-sm">
              {/* Eyes */}
              <div className="absolute top-1.5 left-1.5 w-1 h-1 bg-black rounded-full"></div>
              <div className="absolute top-1.5 right-1.5 w-1 h-1 bg-black rounded-full"></div>
              {/* Smirk (asymmetrical smile to the side) */}
              <div className="absolute bottom-1 left-2 w-2 h-1 border-b border-black rounded-b-full rotate-[-6deg]"></div>
            </div>

            {/* Torso - Loose sky-blue button-down dress shirt, slightly loosened blue tie */}
            <div className="w-6 h-6 bg-sky-200 border-2 border-black rounded-b-sm relative flex flex-col items-center z-20 -mt-[2px] overflow-hidden">
              {/* Rolled sleeves visual look */}
              <div className="absolute left-0 top-2.5 w-1.5 h-1 bg-sky-300 border-t border-black"></div>
              <div className="absolute right-0 top-2.5 w-1.5 h-1 bg-sky-300 border-t border-black"></div>
              {/* Loosened tie overlay */}
              <div className="absolute top-0 w-2.5 h-1 bg-white"></div>
              <div className="absolute top-0.5 w-[3px] h-4 bg-slate-800 border-x border-b border-black rotate-[5deg] origin-top"></div>
            </div>

            {/* Lower Body - Dark blue/black pants */}
            <div className="w-5 h-2.5 flex justify-between px-0.5 -mt-[2px] z-10">
              <div className="w-1.5 h-full bg-slate-900 border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-black rounded-b-sm"></div> {/* Shoe */}
              </div>
              <div className="w-1.5 h-full bg-slate-900 border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-black rounded-b-sm"></div> {/* Shoe */}
              </div>
            </div>
          </div>
        );

      case "pam":
        return (
          <div className="flex flex-col items-center relative select-none">
            {/* Hair - Curly, shoulder-length pink-clipped brownish hair */}
            <div className="absolute -top-[12px] left-1/2 -translate-x-1/2 w-7 h-4.5 bg-[#9A3412] border-2 border-black rounded-t-xl z-10">
              {/* Mini pink clip visible at the back/top side */}
              <div className="absolute top-0.5 right-1 w-1.5 h-1.5 bg-pink-400 border border-black rounded-full"></div>
            </div>

            {/* Head - Skin color */}
            <div className="w-5 h-5 bg-[#FFF5F5] border-2 border-black rounded-md relative flex items-center justify-center z-10 shadow-sm">
              {/* Eyes */}
              <div className="absolute top-1.5 left-1.5 w-1 h-1 bg-black rounded-full"></div>
              <div className="absolute top-1.5 right-1.5 w-1 h-1 bg-black rounded-full"></div>
              {/* Cute smile */}
              <div className="absolute bottom-1 w-2.5 h-1 border-b border-black rounded-b-full"></div>
            </div>

            {/* Torso - Light-pink cardigan over white collared blouse */}
            <div className="w-6 h-6 bg-pink-300 border-2 border-black rounded-b-sm relative flex flex-col items-center z-20 -mt-[2px] overflow-hidden">
              {/* White collar peeking out */}
              <div className="absolute top-0 w-3 h-1.5 bg-white border-b border-black flex justify-between px-0.5">
                <div className="w-1 h-full bg-[#E4E4E7]"></div>
                <div className="w-1 h-full bg-[#E4E4E7]"></div>
              </div>
              {/* Cardigan button line */}
              <div className="absolute left-1/2 top-1.5 bottom-0 w-[2px] bg-pink-400 -translate-x-1/2 flex flex-col justify-around py-0.5">
                <div className="w-1 h-1 bg-white rounded-full border-[0.5px] border-black scale-50"></div>
                <div className="w-1 h-1 bg-white rounded-full border-[0.5px] border-black scale-50"></div>
              </div>
            </div>

            {/* Lower Body - Soft beige/grey pencil skirt with legs and shoes */}
            <div className="w-5.5 h-3 flex flex-col items-center -mt-[2px] z-10">
              {/* Pencil Skirt */}
              <div className="w-full h-1.5 bg-stone-500 border-x border-b border-black rounded-b-sm"></div>
              {/* Tiny legs */}
              <div className="w-4 h-1.5 flex justify-between px-1">
                <div className="w-1 h-full bg-[#FFF5F5] flex flex-col justify-end">
                  <div className="w-1.5 h-[3px] bg-stone-800 -ml-[1px]"></div> {/* Flat Shoe */}
                </div>
                <div className="w-1 h-full bg-[#FFF5F5] flex flex-col justify-end">
                  <div className="w-1.5 h-[3px] bg-stone-800 -ml-[1px]"></div> {/* Flat Shoe */}
                </div>
              </div>
            </div>
          </div>
        );

      case "creed":
        return (
          <div className="flex flex-col items-center relative select-none">
            {/* Hair - Balding, thin fringe on sides, shiny top */}
            <div className="absolute -top-[9px] left-1/2 -translate-x-1/2 w-5.5 h-2 z-10 flex justify-between px-[1px]">
              <div className="w-1.5 h-2 bg-zinc-400 border-t-2 border-l-2 border-b border-black rounded-tl-md"></div>
              <div className="w-2.5 h-1 bg-[#FEF2F2] border-t border-transparent"></div> {/* Bald spot shiny skin top */}
              <div className="w-1.5 h-2 bg-zinc-400 border-t-2 border-r-2 border-b border-black rounded-tr-md"></div>
            </div>

            {/* Head - Skin color */}
            <div className="w-5 h-5 bg-[#FFFBEB] border-2 border-black rounded-md relative flex items-center justify-center z-10 shadow-sm">
              {/* Mysterious dark sunglasses */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 h-1.5 w-4 bg-black border border-black rounded-sm z-20"></div>
              {/* Secretive squinted face smile */}
              <div className="absolute bottom-1 w-2 h-0.5 bg-black"></div>
            </div>

            {/* Torso - Oversized vintage retro blazer, light green shirt, crooked red tie */}
            <div className="w-6 h-6 bg-stone-400 border-2 border-black rounded-b-sm relative flex flex-col items-center z-20 -mt-[2px] overflow-hidden">
              {/* Green shirt collar cutout */}
              <div className="absolute top-0 w-3 h-1.5 bg-emerald-100 border-b border-black flex justify-center">
                {/* Crooked dark-red tie */}
                <div className="w-[3px] h-3.5 bg-red-800 border-x border-b border-black rotate-[-8deg] origin-top"></div>
              </div>
              {/* Retro wide lapels */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-stone-500 border-r border-black"></div>
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-stone-500 border-l border-black"></div>
            </div>

            {/* Lower Body - Mismatched brown pants */}
            <div className="w-5 h-2.5 flex justify-between px-0.5 -mt-[2px] z-10">
              <div className="w-1.5 h-full bg-[#5C4033] border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-zinc-900 rounded-b-sm"></div> {/* Shoe */}
              </div>
              <div className="w-1.5 h-full bg-[#5C4033] border-x border-b border-black flex flex-col justify-end">
                <div className="w-full h-1 bg-zinc-900 rounded-b-sm"></div> {/* Shoe */}
              </div>
            </div>
          </div>
        );

      default:
        // Fallback for custom or unidentified agents (keep it simple with an emoji avatar head and full body)
        return (
          <div className="flex flex-col items-center relative select-none">
            <div className="w-5 h-5 bg-[#FEF2F2] border-2 border-black rounded-md relative flex items-center justify-center z-10 shadow-sm">
              <span className="text-xs">{agent.emoji}</span>
            </div>
            <div className="w-6 h-5 bg-indigo-600 border-2 border-black rounded-b-sm relative flex flex-col items-center z-20 -mt-[2px] overflow-hidden"></div>
            <div className="w-5 h-2 flex justify-between px-0.5 -mt-[2px] z-10">
              <div className="w-1.5 h-full bg-slate-900 border-x border-b border-black"></div>
              <div className="w-1.5 h-full bg-slate-900 border-x border-b border-black"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative transition-all duration-200 ${
        isSelected ? "scale-110 z-30" : "hover:scale-105"
      }`}
    >
      {/* Selection shadow pulse glow */}
      {isSelected && (
        <div className="absolute inset-x-[-4px] inset-y-[-4px] rounded-full bg-amber-400/30 filter blur-sm animate-ping pointer-events-none"></div>
      )}

      {/* Main Animated Full Body */}
      <div
        className={`${
          isMoving 
            ? "animate-[bounce_0.5s_infinite]" 
            : "animate-[pulse_4s_infinite_ease-in-out]"
        }`}
      >
        {renderAgentBody()}
      </div>

      {/* Pacing status marker */}
      {isMoving && (
        <span className="absolute -top-3 -right-3 flex h-3 w-3 z-30">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border border-white"></span>
        </span>
      )}
    </div>
  );
}
