import React, { useState, useEffect } from "react";
import { Moon, Sun, Play, Shield, CheckSquare, Sparkles, Coffee, RefreshCw } from "lucide-react";
import { JobListing, Application } from "../types";

interface PipelineSimulationProps {
  jobs: JobListing[];
  applications: Application[];
  onAddApplication: (app: Application) => void;
  addLogMessage: (msg: string) => void;
  isNightMode: boolean;
  setIsNightMode: (night: boolean) => void;
  onSetAgentsTarget: (agentId: string, tx: number, ty: number, status: string, dialogue?: string) => void;
}

export default function PipelineSimulation({
  jobs,
  applications,
  onAddApplication,
  addLogMessage,
  isNightMode,
  setIsNightMode,
  onSetAgentsTarget,
}: PipelineSimulationProps) {
  const [pipelineState, setPipelineState] = useState<"idle" | "running" | "completed">("idle");
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      time: "11:00 PM",
      title: "Night Pipeline Initiated",
      desc: "Creed Bratton starts the deep-web scanner for jobs that don't technically exist but pay extremely well.",
      agent: "creed",
      targetX: 2,
      targetY: 6,
      log: "Creed initiated the deep web job scraper and successfully bypassed 3 corporate firewalls.",
    },
    {
      time: "01:15 AM",
      title: "Casually Drafting",
      desc: "Jim Halpert signs in from his couch. He drinks a juice box and tailors 2 cover letters in 10 minutes.",
      agent: "jim",
      targetX: 5,
      targetY: 4,
      log: "Jim casually drafted a highly humanized cover letter for a Senior Developer opening. It took him very little effort.",
    },
    {
      time: "03:00 AM",
      title: "Maximum Penetration Protocol",
      desc: "Dwight Schrute activates defense matrix. He inspects job requirements and adds forklift driving to your skills.",
      agent: "dwight",
      targetX: 6,
      targetY: 4,
      log: "Dwight compiled your profile into an unstoppable armor of combat-ready technical skill. Resume security: 100%.",
    },
    {
      time: "04:30 AM",
      title: "Aesthetic Fine-Tuning",
      desc: "Pam Beesly polishes the layout, swapping fonts and adding elegant margins. Jim looks at her and smiles.",
      agent: "pam",
      targetX: 10,
      targetY: 3,
      log: "Pam neatened all document headers and verified typographic grid balance. Creative rating increased by 40%.",
    },
    {
      time: "06:00 AM",
      title: "The Regional Sign-off",
      desc: "Michael Scott wakes up, drafts an inspirational quote, and signs all letters 'Somehow I Manage.'",
      agent: "michael",
      targetX: 2,
      targetY: 2,
      log: "Michael Scott signed off on all materials, declared 'That's what she said' to a resume formatting error, and hit submit.",
    },
  ];

  const runPipeline = () => {
    if (jobs.length === 0) {
      alert("Please submit and analyze your CV first so the agents know what skills to search for!");
      return;
    }

    setPipelineState("running");
    setCurrentStep(0);
    setProgress(0);
    setIsNightMode(true);
    addLogMessage("⚠️ NIGHT PIPELINE LAUNCHED: Go to bed! Dunder Mifflin will run the application machine.");

    // Loop through steps sequentially
    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        const step = steps[stepIdx];
        setCurrentStep(stepIdx);
        setProgress(((stepIdx + 1) / steps.length) * 100);

        // Move the active agent to the conference room for a meeting
        onSetAgentsTarget(step.agent, 9, 2, "Attending Night Pipeline Meeting", "We are running the night pipeline!");
        addLogMessage(`⏱️ [${step.time}] ${step.log}`);

        stepIdx++;
      } else {
        clearInterval(interval);
        completePipeline();
      }
    }, 4500);
  };

  const completePipeline = () => {
    setPipelineState("completed");
    setIsNightMode(false);
    setProgress(100);
    addLogMessage("🌅 MORNING ARRIVED: Night Pipeline Completed successfully! Your applications are ready.");

    // Automatically submit all pending drafts
    jobs.forEach((job) => {
      const alreadyApped = applications.some((a) => a.jobId === job.id);
      if (!alreadyApped) {
        const personas: Array<"michael" | "dwight" | "jim" | "pam"> = ["jim", "dwight", "pam", "michael"];
        const randomPersona = personas[Math.floor(Math.random() * personas.length)];
        
        const newApp: Application = {
          id: `app-${Date.now()}-${job.id}`,
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          persona: randomPersona,
          coverLetter: `### Cover Letter by ${randomPersona.toUpperCase()}

Dear Hiring Team,

I am writing on behalf of our highly qualified candidate to express immense interest in your opening for **${job.title}** at **${job.company}**.

Our candidate is extremely skilled in **${job.skillsRequired.slice(0, 3).join(", ")}**, and matches your requirements perfectly. We look forward to scheduling an interview as soon as possible.

Best regards,
Dunder Mifflin Agent ${randomPersona.toUpperCase()}`,
          refurbishedCv: `### Refurbished Resume for ${job.title}

*Tailored to match ${job.company}*

**Skills Highlighted:**
${job.skillsRequired.map((s) => `- ${s}`).join("\n")}

**Professional Summary:**
Uniquely qualified full-stack professional optimized for the high-impact operational guidelines of ${job.company}.`,
          status: "submitted",
          appliedAt: new Date().toLocaleDateString(),
          logs: [`System: Automated application submitted successfully by ${randomPersona} during the Night Pipeline.`],
        };
        onAddApplication(newApp);
        addLogMessage(`✅ [SUBMITTED] Job applied successfully: ${job.title} at ${job.company}`);
      }
    });
  };

  return (
    <div className={`border-4 border-black transition-all duration-300 rounded-2xl p-6 relative overflow-hidden ${
      isNightMode 
        ? "bg-slate-900 text-white border-indigo-950 shadow-[6px_6px_0px_0px_rgba(99,102,241,1)]" 
        : "bg-white text-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
    }`}>
      {/* Background radial highlight for Night mode */}
      {isNightMode && (
        <div className="absolute inset-0 bg-indigo-950/10 pointer-events-none animate-pulse"></div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-sans font-black uppercase text-xl flex items-center gap-2">
            {isNightMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
            Night Shift Application Engine
          </h2>
          <p className={`text-xs mt-1 font-bold ${isNightMode ? "text-slate-400" : "text-gray-600"}`}>
            Initiate the simulated overnight pipeline. Wake up to a list of professionally tailored submissions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono font-black uppercase opacity-75">
            Office Lights:
          </span>
          <button
            onClick={() => setIsNightMode(!isNightMode)}
            className={`px-3 py-1.5 text-[10px] font-mono font-black rounded border-2 border-black transition cursor-pointer flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
              isNightMode
                ? "bg-indigo-950 text-indigo-200"
                : "bg-[#FFD700] text-black"
            }`}
          >
            {isNightMode ? (
              <>
                <Moon className="w-3.5 h-3.5" /> Dark Mode On
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" /> Light Mode On
              </>
            )}
          </button>
        </div>
      </div>

      {pipelineState === "idle" && (
        <div className={`p-8 border-4 border-dashed rounded-2xl flex flex-col items-center justify-center text-center transition-colors ${
          isNightMode ? "bg-slate-950 border-indigo-700" : "bg-[#FFF7ED] border-black"
        }`}>
          <Moon className={`w-12 h-12 mb-3 animate-bounce ${isNightMode ? "text-indigo-400" : "text-amber-500"}`} />
          <h4 className="font-sans font-black uppercase text-sm">Ready to execute the Night Pipeline?</h4>
          <p className={`text-xs max-w-sm mt-1.5 leading-relaxed font-bold ${isNightMode ? "text-slate-400" : "text-stone-700"}`}>
            When you run this pipeline, the office dims, and the agents gather in the Conference Room. One by one, they search, refine, edit, and apply automatically for all scouted jobs.
          </p>
          <button
            onClick={runPipeline}
            className="mt-5 px-6 py-3 bg-[#4F46E5] hover:bg-indigo-700 text-white font-sans font-black uppercase text-xs rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 transition cursor-pointer active:translate-y-[1.5px] active:shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)]"
          >
            <Play className="w-3.5 h-3.5 fill-white" /> Initiate Night Pipeline Shift
          </button>
        </div>
      )}

      {pipelineState === "running" && (
        <div className={`space-y-6 border-4 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
          isNightMode ? "bg-slate-950" : "bg-zinc-100"
        }`}>
          {/* Progress bar */}
          <div>
            <div className="flex justify-between items-center text-xs font-mono font-black uppercase mb-2">
              <span className="flex items-center gap-1.5 text-[#4F46E5]">
                <Coffee className="w-4 h-4 animate-spin text-[#4F46E5]" />
                Pipeline running overnight...
              </span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-white h-4 rounded-full overflow-hidden border-2 border-black">
              <div
                className="bg-gradient-to-r from-[#4F46E5] to-[#FFD700] h-full transition-all duration-300 ease-out border-r-2 border-black"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Stepper display */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-2">
            {steps.map((step, idx) => {
              const isActive = currentStep === idx;
              const isPast = currentStep > idx;

              return (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border-2 border-black transition-all duration-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    isActive
                      ? "bg-[#FFD700] text-black scale-102 font-bold animate-pulse"
                      : isPast
                      ? "bg-emerald-100 text-black opacity-60"
                      : "bg-white text-gray-400 opacity-40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-black">{step.time}</span>
                    {isPast && <span className="text-emerald-700 text-xs font-black">✓</span>}
                  </div>
                  <h5 className="font-sans font-black text-xs mt-1.5 uppercase tracking-tight">{step.title}</h5>
                  <p className="text-[9px] font-bold mt-1 line-clamp-2">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {pipelineState === "completed" && (
        <div className={`p-8 border-4 border-black rounded-2xl flex flex-col items-center justify-center text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
          isNightMode ? "bg-slate-950 border-indigo-700" : "bg-[#F0FDFA]"
        }`}>
          <CheckSquare className="w-12 h-12 text-emerald-600 animate-pulse mb-3" />
          <h4 className="font-sans font-black uppercase text-base">Overnight Pipeline Complete!</h4>
          <p className={`text-xs max-w-md mt-1.5 leading-relaxed font-bold ${isNightMode ? "text-slate-300" : "text-slate-700"}`}>
            Excellent job. Dunder Mifflin has executed all operations. You woke up to successfully submitted applications. You can inspect the submitted list in the Scouted Vacancies panel.
          </p>
          <div className="flex gap-4 mt-5">
            <button
              onClick={runPipeline}
              className="px-5 py-2.5 bg-white border-2 border-black text-black font-sans font-black uppercase text-xs rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Re-run Simulation
            </button>
            <button
              onClick={() => {
                setPipelineState("idle");
              }}
              className="px-5 py-2.5 bg-[#FFD700] hover:bg-yellow-400 border-2 border-black text-black font-sans font-black uppercase text-xs rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition cursor-pointer"
            >
              Back to Idle Shift
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
