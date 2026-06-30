import React, { useState, useEffect } from "react";
import { Agent, OfficeTile } from "../types";
import { Coffee, Award, Play, ShieldAlert, FileText, UserCheck, HelpCircle } from "lucide-react";
import FullBodyAgent from "./FullBodyAgent";

interface OfficeGridProps {
  agents: Agent[];
  setAgents: React.Dispatch<React.SetStateAction<Agent[]>>;
  simulationLogs: string[];
  activeTask: string | null;
  isNightMode?: boolean;
}

const GRID_SIZE_X = 12;
const GRID_SIZE_Y = 8;

const INITIAL_TILES: OfficeTile[] = [];

// Generate the Scranton Office layout
for (let y = 0; y < GRID_SIZE_Y; y++) {
  for (let x = 0; x < GRID_SIZE_X; x++) {
    let type: OfficeTile["type"] = "floor";
    let owner: string | undefined;

    // Outer Walls
    if (y === 0 || y === GRID_SIZE_Y - 1 || x === 0 || x === GRID_SIZE_X - 1) {
      type = "wall";
    }
    // Michael's Office (top left partition)
    else if (x === 4 && y <= 3) {
      type = "wall";
    }
    else if (x < 4 && y === 3) {
      type = "wall";
    }
    // Conference Room (top right partition)
    else if (x === 8 && y <= 3) {
      type = "wall";
    }
    // Desks setup
    else if (x === 2 && y === 2) {
      type = "desk";
      owner = "michael";
    }
    else if (x === 2 && y === 1) {
      type = "chair";
      owner = "michael";
    }
    else if (x === 6 && y === 5) {
      type = "desk";
      owner = "dwight";
    }
    else if (x === 6 && y === 4) {
      type = "chair";
      owner = "dwight";
    }
    else if (x === 5 && y === 5) {
      type = "desk";
      owner = "jim";
    }
    else if (x === 5 && y === 4) {
      type = "chair";
      owner = "jim";
    }
    else if (x === 10 && y === 3) {
      type = "reception";
      owner = "pam";
    }
    else if (x === 10 && y === 2) {
      type = "chair";
      owner = "pam";
    }
    else if (x === 2 && y === 6) {
      type = "desk";
      owner = "creed";
    }
    else if (x === 2 && y === 5) {
      type = "chair";
      owner = "creed";
    }
    // Room furniture
    else if (x === 10 && y === 5) {
      type = "watercooler";
    }
    else if (x === 1 && y === 6) {
      type = "plant";
    }
    else if (x === 10 && y === 1) {
      type = "plant";
    }
    // Conference table (inside conference partition)
    else if (x >= 9 && x <= 10 && y === 2) {
      type = "conference";
    }

    INITIAL_TILES.push({ x, y, type, owner });
  }
}

export default function OfficeGrid({ agents, setAgents, simulationLogs, activeTask, isNightMode = false }: OfficeGridProps) {
  const [tiles] = useState<OfficeTile[]>(INITIAL_TILES);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  // Smooth agent grid movement simulation (walk towards targets step-by-step)
  useEffect(() => {
    const timer = setInterval(() => {
      setAgents((prevAgents) =>
        prevAgents.map((agent) => {
          let { gridX, gridY, targetX, targetY } = agent;

          // If reached target, set a random target nearby to simulate pacing/office activity
          if (gridX === targetX && gridY === targetY) {
            // 20% chance to pace around their work area
            if (Math.random() < 0.25) {
              let homeX = 5;
              let homeY = 4;
              if (agent.id === "michael") { homeX = 2; homeY = 2; }
              else if (agent.id === "dwight") { homeX = 6; homeY = 4; }
              else if (agent.id === "jim") { homeX = 5; homeY = 5; }
              else if (agent.id === "pam") { homeX = 10; homeY = 2; }
              else if (agent.id === "creed") { homeX = 2; homeY = 6; }

              // Pick random cell within 2 blocks
              const nextTargetX = Math.max(1, Math.min(GRID_SIZE_X - 2, homeX + Math.floor(Math.random() * 3) - 1));
              const nextTargetY = Math.max(1, Math.min(GRID_SIZE_Y - 2, homeY + Math.floor(Math.random() * 3) - 1));
              
              // Ensure we don't land on a solid wall tile
              const targetTile = tiles.find(t => t.x === nextTargetX && t.y === nextTargetY);
              if (targetTile && targetTile.type !== "wall") {
                return { ...agent, targetX: nextTargetX, targetY: nextTargetY };
              }
            }
            return agent;
          }

          // Move step towards target
          let nextX = gridX;
          let nextY = gridY;

          if (gridX < targetX) nextX += 1;
          else if (gridX > targetX) nextX -= 1;
          else if (gridY < targetY) nextY += 1;
          else if (gridY > targetY) nextY -= 1;

          // Simple wall avoidance
          const nextTile = tiles.find((t) => t.x === nextX && t.y === nextY);
          if (nextTile && nextTile.type === "wall") {
            // Try another axis
            if (gridX !== targetX) {
              nextX = gridX;
              if (gridY < targetY) nextY += 1;
              else if (gridY > targetY) nextY -= 1;
            } else {
              nextY = gridY;
              if (gridX < targetX) nextX += 1;
              else if (gridX > targetX) nextX -= 1;
            }
          }

          return { ...agent, gridX: nextX, gridY: nextY };
        })
      );
    }, 450);

    return () => clearInterval(timer);
  }, [tiles, setAgents]);

  const handleAgentClick = (agent: Agent) => {
    setSelectedAgent(agent);
  };

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 rounded-2xl border-4 border-black transition-all duration-300 ${
      isNightMode 
        ? "bg-slate-900 border-indigo-950 text-white shadow-[6px_6px_0px_0px_rgba(99,102,241,1)]" 
        : "bg-white text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
    }`}>
      {/* Simulation Stage */}
      <div className="lg:col-span-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <h3 className={`font-sans font-black text-lg uppercase tracking-tight ${
                isNightMode ? "text-indigo-300" : "text-black"
              }`}>
                Dunder Mifflin Scranton HQ
              </h3>
            </div>
            {activeTask && (
              <div className={`px-3 py-1 text-xs rounded-full border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] animate-pulse font-mono font-black flex items-center gap-1.5 ${
                isNightMode ? "bg-indigo-950 text-indigo-300" : "bg-[#FFD700] text-black"
              }`}>
                <Coffee className="w-3.5 h-3.5 animate-spin" />
                {activeTask}
              </div>
            )}
          </div>

          {/* Scranton RPG Interactive Map */}
          <div className={`relative aspect-[12/8] w-full border-4 border-black rounded-2xl overflow-hidden shadow-[inset_0_4px_10px_rgba(0,0,0,0.3)] p-2 select-none ${
            isNightMode ? "bg-indigo-950/90" : "bg-[#A5B4FC]"
          }`}>
            {/* Ambient Office Floor Texture & Grid */}
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 opacity-20 pointer-events-none border-collapse">
              {Array.from({ length: GRID_SIZE_X * GRID_SIZE_Y }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-black/30"></div>
              ))}
            </div>

            {/* Render Office Rooms / Subsections */}
            <div className={`absolute top-1 left-2 text-[10px] font-mono font-black uppercase tracking-wider ${
              isNightMode ? "text-indigo-400" : "text-slate-700"
            }`}>Michael&apos;s Office</div>
            <div className={`absolute top-1 right-1/4 text-[10px] font-mono font-black uppercase tracking-wider ${
              isNightMode ? "text-indigo-400" : "text-slate-700"
            }`}>Conference Room</div>
            <div className={`absolute bottom-1.5 left-2 text-[10px] font-mono font-black uppercase tracking-wider ${
              isNightMode ? "text-indigo-400" : "text-slate-700"
            }`}>The Annex</div>
            <div className={`absolute bottom-1.5 right-2 text-[10px] font-mono font-black uppercase tracking-wider ${
              isNightMode ? "text-indigo-400" : "text-slate-700"
            }`}>Reception Area</div>

            {/* Tiles layer */}
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 p-1">
              {tiles.map((tile, idx) => {
                let cellClass = "flex items-center justify-center relative ";
                let label = "";

                if (tile.type === "wall") {
                  cellClass += "bg-slate-900 border-black border-2 rounded m-[1px]";
                } else if (tile.type === "desk") {
                  cellClass += "bg-amber-600 border-black border-2 rounded shadow m-1";
                  label = "💻";
                } else if (tile.type === "chair") {
                  cellClass += "text-slate-800";
                  label = "💺";
                } else if (tile.type === "reception") {
                  cellClass += "bg-zinc-700 border-black border-2 rounded shadow m-1";
                  label = "📞";
                } else if (tile.type === "conference") {
                  cellClass += "bg-[#F3F4F6] border-black border-2 rounded-lg m-1";
                  label = "🪵";
                } else if (tile.type === "watercooler") {
                  cellClass += "text-sky-400 animate-pulse";
                  label = "💧";
                } else if (tile.type === "plant") {
                  cellClass += "text-emerald-600 animate-bounce";
                  label = "🪴";
                }

                return (
                  <div
                    key={idx}
                    className={cellClass}
                    style={{ gridColumnStart: tile.x + 1, gridRowStart: tile.y + 1 }}
                  >
                    {label && <span className="text-sm">{label}</span>}
                  </div>
                );
              })}

              {/* Agents Layer */}
              {agents.map((agent) => {
                const isSelected = selectedAgent?.id === agent.id;
                return (
                  <div
                    key={agent.id}
                    onClick={() => handleAgentClick(agent)}
                    className={`absolute flex flex-col items-center justify-center transition-all duration-300 ease-out cursor-pointer z-20`}
                    style={{
                      width: "8.333333%",
                      height: "12.5%",
                      left: `${agent.gridX * 8.333333}%`,
                      top: `${agent.gridY * 12.5}%`,
                    }}
                  >
                    {/* Character Speech Bubble */}
                    {agent.dialogue && (
                      <div className="absolute bottom-[90%] left-1/2 -translate-x-1/2 bg-white text-black text-[10px] px-2.5 py-1.5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black whitespace-nowrap z-50 animate-bounce max-w-[150px] overflow-hidden text-ellipsis">
                        <div className="font-black text-[9px] uppercase tracking-tight text-[#4F46E5] line-clamp-1">{agent.name}</div>
                        <span className="italic font-bold">&ldquo;{agent.dialogue}&rdquo;</span>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-white"></div>
                      </div>
                    )}

                    {/* Character Avatar Full Body */}
                    <FullBodyAgent agent={agent} isSelected={isSelected} isNightMode={isNightMode} />

                    {/* Mini Tag */}
                    <span className="bg-black text-white text-[8px] font-sans font-black px-1.5 py-0.5 rounded-md mt-1 border border-black uppercase tracking-tight">
                      {agent.name.split(" ")[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Agent card */}
        <div className={`mt-4 p-4 border-4 border-black rounded-2xl min-h-[110px] flex items-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-colors ${
          isNightMode ? "bg-slate-950 text-white border-indigo-400" : "bg-[#FFF7ED]"
        }`}>
          {selectedAgent ? (
            <>
              <div className="scale-125 shrink-0 ml-2 mr-4">
                <FullBodyAgent agent={selectedAgent} isSelected={false} isNightMode={isNightMode || false} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-sans font-black text-base">{selectedAgent.name}</h4>
                  <span className={`text-[9px] font-mono font-black px-2 py-0.5 rounded-full border border-black uppercase ${
                    isNightMode ? "bg-indigo-900 text-indigo-100" : "bg-white text-black"
                  }`}>
                    {selectedAgent.role}
                  </span>
                </div>
                <p className="text-xs mt-1 italic font-bold">
                  &ldquo;{selectedAgent.statusText}&rdquo;
                </p>
                <button
                  onClick={() => {
                    const quotes = {
                      michael: [
                        "I am running away from my responsibilities. And it feels good.",
                        "Would I rather be feared or loved? Easy. Both. I want people to be afraid of how much they love me.",
                        "Sometimes I'll start a sentence, and I don't even know where it's going. I just hope I find it along the way."
                      ],
                      dwight: [
                        "Before I do anything, I ask myself: 'Would an idiot do that?' And if the answer is yes, I do not do that thing.",
                        "Bears. Beets. Battlestar Galactica.",
                        "Security is not a joke. When writing cover letters, total dominance is required."
                      ],
                      jim: [
                        "I am currently putting Dwight's resume in a bowl of jello.",
                        "Honestly, writing this is the most productive thing I've done all year.",
                        "If you need an actual good humanized draft, just ask me. I don't bite."
                      ],
                      pam: [
                        "I designed a beautiful layout. Aesthetic appeal increases call-back rate by 47%.",
                        "Be strong. You are going to land this. Just don't let Michael read it first.",
                        "I am happy to handle the administration of your career."
                      ],
                      creed: [
                        "If I can't scuba, then what's this all been about? What am I working toward?",
                        "I have a guy. He does resumes. Very fast. No questions asked.",
                        "Just write that you served in the Secret Service. No one ever checks."
                      ]
                    };
                    const agentQuotes = quotes[selectedAgent.id];
                    const randomQuote = agentQuotes[Math.floor(Math.random() * agentQuotes.length)];
                    setAgents(prev => prev.map(a => a.id === selectedAgent.id ? { ...a, dialogue: randomQuote } : a));
                    setSelectedAgent(prev => prev ? { ...prev, dialogue: randomQuote } : null);
                  }}
                  className={`mt-2 px-3 py-1 border-2 border-black rounded text-[10px] font-mono font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 cursor-pointer transition ${
                    isNightMode ? "bg-indigo-600 text-white hover:bg-indigo-500" : "bg-[#FFD700] text-black hover:bg-yellow-400"
                  }`}
                >
                  <Play className="w-2.5 h-2.5 fill-current" /> Trigger Monologue
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-xs italic font-black mx-auto">
              <HelpCircle className="w-4 h-4 text-slate-500" />
              Click any agent avatar inside the office grid to inspect their current sitcom monologue or status update!
            </div>
          )}
        </div>
      </div>

      {/* Sarcastic Office Feed */}
      <div className="lg:col-span-4 flex flex-col h-[400px] lg:h-auto">
        <h3 className="font-sans font-black uppercase text-sm mb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-red-500" />
          Sitcom Application Feed
        </h3>
        <div className="flex-1 bg-black border-4 border-black rounded-xl p-4 overflow-y-auto font-mono text-[11px] leading-relaxed flex flex-col-reverse gap-2.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {simulationLogs.map((log, idx) => {
            let colorClass = "text-slate-400";
            if (log.includes("Michael")) colorClass = "text-cyan-300";
            else if (log.includes("Dwight")) colorClass = "text-emerald-300 font-bold";
            else if (log.includes("Jim")) colorClass = "text-sky-300";
            else if (log.includes("Pam")) colorClass = "text-pink-300";
            else if (log.includes("Creed")) colorClass = "text-purple-300";
            else if (log.includes("SUCCESS") || log.includes("Submitted")) colorClass = "text-yellow-300 font-black border-l-4 border-yellow-400 pl-2 bg-yellow-400/10 py-1";

            return (
              <div key={idx} className={`${colorClass} animate-fadeIn`}>
                <span className="text-slate-600 mr-1 font-normal">[{new Date().toLocaleTimeString()}]</span> {log}
              </div>
            );
          })}
          {simulationLogs.length === 0 && (
            <div className="text-slate-600 italic text-center my-auto">
              No simulation logs. Configure your profile and start the job pipeline to watch Dunder Mifflin spring to action!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
