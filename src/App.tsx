import React, { useState, useEffect } from "react";
import { UserProfile, JobListing, Application, Agent } from "./types";
import OfficeGrid from "./components/OfficeGrid";
import ProfileSection from "./components/ProfileSection";
import JobPanel from "./components/JobPanel";
import PipelineSimulation from "./components/PipelineSimulation";
import { Coffee, Briefcase, Moon, Sun, ShieldAlert, Award, FileText } from "lucide-react";

const INITIAL_AGENTS: Agent[] = [
  {
    id: "michael",
    name: "Michael Scott",
    role: "Regional Manager",
    emoji: "💼",
    color: "#0284c7",
    gridX: 2,
    gridY: 2,
    targetX: 2,
    targetY: 2,
    statusText: "Currently eating a cheese ball and planning a fake security drill.",
    dialogue: "Would I rather be feared or loved? Easy. Both. I want people to be afraid of how much they love my job applications.",
  },
  {
    id: "dwight",
    name: "Dwight Schrute",
    role: "Regional Assistant Manager",
    emoji: "👓",
    color: "#059669",
    gridX: 6,
    gridY: 4,
    targetX: 6,
    targetY: 4,
    statusText: "Inspecting spelling safety levels. Vetting CV defenses.",
    dialogue: "Bears. Beets. Battlestar Galactica. Bulletproof custom cover letters.",
  },
  {
    id: "jim",
    name: "Jim Halpert",
    role: "Senior Sales Representative",
    emoji: "📎",
    color: "#2563eb",
    gridX: 5,
    gridY: 5,
    targetX: 5,
    targetY: 5,
    statusText: "Putting Dwight's resume inside grape jello.",
    dialogue: "Writing humanized cover letters is basically my primary superpower.",
  },
  {
    id: "pam",
    name: "Pam Beesly",
    role: "Office Administrator",
    emoji: "🎨",
    color: "#db2777",
    gridX: 10,
    gridY: 2,
    targetX: 10,
    targetY: 2,
    statusText: "Drawing custom watercolor bullet points for your skills list.",
    dialogue: "I polished the document fonts. Artistic appeal increases callback rates by 47%.",
  },
  {
    id: "creed",
    name: "Creed Bratton",
    role: "Quality Assurance rogue",
    emoji: "🕵️‍♂️",
    color: "#7c3aed",
    gridX: 2,
    gridY: 6,
    targetX: 2,
    targetY: 6,
    statusText: "Selling old printers on Craigslist. Scouting scuba positions.",
    dialogue: "If I can't scuba, what has this all been about? What am I working toward?",
  },
];

export default function App() {
  const [profile, setProfile] = useState<UserProfile>({
    cvText: "",
    linkedinUrl: "",
    portfolioUrl: "",
    extractedSkills: [],
    targetRoles: [],
    professionalBrand: "",
  });

  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingApp, setIsGeneratingApp] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);

  // Helper to append updates to log board
  const addLogMessage = (msg: string) => {
    setSimulationLogs((prev) => [msg, ...prev]);
  };

  // Setup initial welcome logs
  useEffect(() => {
    addLogMessage("💼 [WELCOME] Dunder Hunt system loaded successfully.");
    addLogMessage("📞 Pam Beesly: Hello! Welcome to Dunder Mifflin Scranton. Please load your CV at the bottom so we can start applying for you.");
  }, []);

  // Update specific agent coordinate targets
  const handleSetAgentsTarget = (agentId: string, tx: number, ty: number, status: string, dialogue?: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === agentId
          ? { ...a, targetX: tx, targetY: ty, statusText: status, ...(dialogue ? { dialogue } : {}) }
          : a
      )
    );
  };

  // Real-time server side CV Analysis & Match scouting
  const handleAnalyzeCV = async (updatedProfile: UserProfile) => {
    setIsAnalyzing(true);
    setActiveTask("Dwight's Audit");
    handleSetAgentsTarget("dwight", 9, 2, "Conducting rigorous technical CV security audit.", "INITIATING EXHAUSTIVE SPECIFICATION INTEGRITY CHECK.");
    addLogMessage("🛡️ Dwight Schrute started an exhaustive technical scan of your CV.");

    try {
      const res = await fetch("/api/analyze-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProfile),
      });
      if (!res.ok) throw new Error("CV vetting failed. Please check server settings.");
      const data = await res.json();

      // Save profile
      const finalProfile = { ...updatedProfile, ...data };
      setProfile(finalProfile);
      addLogMessage("✓ Dwight Schrute: Profile vetted successfully. Formatting is secure.");
      addLogMessage(`✨ Authentic Brand: "${data.professionalBrand}"`);

      // Announce Michael meeting
      setActiveTask("Michael's Brainstorming");
      handleSetAgentsTarget("michael", 9, 2, "Leading emergency scouting meeting.", "EMERGENCY CONFERENCE ROOM MEETING NOW!");
      addLogMessage("👔 Michael Scott called an emergency brainstorming session in the Conference Room.");

      // Fetch tailored jobs matching brand
      const jobsRes = await fetch("/api/generate-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: data.extractedSkills,
          targetRoles: data.targetRoles,
          brand: data.professionalBrand,
        }),
      });
      if (!jobsRes.ok) throw new Error("Failed to scout vacancies.");
      const matchedJobs = await jobsRes.json();
      setJobs(matchedJobs);

      addLogMessage(`🎯 SUCCESS: Michael Scott has scouted ${matchedJobs.length} aligned vacancies!`);
      matchedJobs.forEach((job: any) => {
        addLogMessage(`💼 Matched Opening: ${job.title} at ${job.company} (${job.matchScore}% synergy alignment)`);
      });

    } catch (err: any) {
      addLogMessage(`❌ Simulation Error: ${err.message || "Failed to reach server backend."}`);
    } finally {
      setIsAnalyzing(false);
      setActiveTask(null);
    }
  };

  // Real-time server-side application tailoring
  const handleGenerateApplication = async (job: JobListing, persona: "michael" | "dwight" | "jim" | "pam" | "creed") => {
    setIsGeneratingApp(true);
    setActiveTask(`Agent ${persona.toUpperCase()} is writing`);
    addLogMessage(`✍️ Assigning cover letter draft task to ${persona.toUpperCase()}`);

    // Walk the selected character to their desk to draft
    let tx = 5, ty = 5;
    if (persona === "michael") { tx = 2; ty = 2; }
    else if (persona === "dwight") { tx = 6; ty = 4; }
    else if (persona === "pam") { tx = 10; ty = 2; }
    else if (persona === "creed") { tx = 2; ty = 6; }

    handleSetAgentsTarget(persona, tx, ty, "Drafting customized documents...", "I am writing an absolute masterpiece. Back off.");

    try {
      const res = await fetch("/api/generate-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userProfile: profile,
          job,
          persona,
        }),
      });
      if (!res.ok) throw new Error("Drafting failed.");
      const data = await res.json();

      const newApp: Application = {
        id: `app-${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        persona,
        coverLetter: data.coverLetter,
        refurbishedCv: data.refurbishedCv,
        status: "draft",
        logs: [`System: Draft compiled by ${persona} agent.`],
      };

      setApplications((prev) => {
        const filtered = prev.filter((app) => app.jobId !== job.id);
        return [...filtered, newApp];
      });

      addLogMessage(`🎉 SUCCESS: ${persona.toUpperCase()} has drafted fully tailored application materials for ${job.title}!`);

    } catch (err: any) {
      addLogMessage(`❌ Drafting Error: ${err.message || "Tailoring failed."}`);
    } finally {
      setIsGeneratingApp(false);
      setActiveTask(null);
    }
  };

  const handleUpdateApplication = (appId: string, updatedFields: Partial<Application>) => {
    setApplications((prev) => prev.map((app) => app.id === appId ? { ...app, ...updatedFields } : app));
    addLogMessage("✍️ Document edit saved successfully.");
  };

  const handleApplyNow = (appId: string) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          addLogMessage(`✅ [SUCCESS] Application submitted successfully to ${app.company} for ${app.jobTitle}!`);
          return {
            ...app,
            status: "submitted",
            appliedAt: new Date().toLocaleDateString(),
          };
        }
        return app;
      })
    );
  };

  const handleAddApplication = (app: Application) => {
    setApplications((prev) => {
      const filtered = prev.filter((a) => a.jobId !== app.jobId);
      return [...filtered, app];
    });
  };

  return (
    <div className={`min-h-screen transition-all duration-500 font-sans select-none flex flex-col justify-between ${
      isNightMode ? "bg-slate-950 text-slate-100" : "bg-[#F3F4F6] text-black"
    }`}>
      {/* Decorative top header bar: Dunder AI-Mifflin style */}
      <div className={`border-b-4 border-black px-6 py-4 flex flex-col sm:flex-row items-center justify-between shadow-[0_4px_0_0_rgba(0,0,0,1)] transition-colors duration-500 ${
        isNightMode ? "bg-[#312E81] text-white" : "bg-[#FFD700] text-black"
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-black text-white border-2 border-white rounded-lg font-mono font-black text-xl tracking-tighter shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]">
            D
          </div>
          <div>
            <h1 className="font-sans font-black text-xl sm:text-2xl tracking-tighter uppercase flex items-center gap-2">
              DUNDER AI-MIFFLIN
              <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full border border-black uppercase tracking-wider ${
                isNightMode ? "bg-indigo-900 text-indigo-200" : "bg-white text-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
              }`}>
                Sitcom Job Hunt v3.5
              </span>
            </h1>
            <p className="text-[11px] font-mono font-bold mt-0.5 opacity-80">
              Automated Overnight Career Pipeline // 100% Client-Authorized Scranton Sarcasm
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 sm:mt-0">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] font-mono font-black uppercase opacity-75">NIGHT PIPELINE:</span>
            <p className={`text-[11px] font-mono font-black flex items-center gap-1 justify-end ${
              isNightMode ? "text-amber-400" : "text-green-700"
            }`}>
              <span className={`h-2 w-2 rounded-full animate-pulse ${
                isNightMode ? "bg-amber-400" : "bg-green-700"
              }`}></span>
              {isNightMode ? "ACTIVE (SLEEP MODE)" : "STABLE & ARMED"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Workspace Frame */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 flex-1 w-full">
        
        {/* Interactive Office Grid Visual Simulator (Pokémon game simulation map) */}
        <section id="office-simulator">
          <OfficeGrid
            agents={agents}
            setAgents={setAgents}
            simulationLogs={simulationLogs}
            activeTask={activeTask}
            isNightMode={isNightMode}
          />
        </section>

        {/* Night Shift Application Engine */}
        <section id="night-shift">
          <PipelineSimulation
            jobs={jobs}
            applications={applications}
            onAddApplication={handleAddApplication}
            addLogMessage={addLogMessage}
            isNightMode={isNightMode}
            setIsNightMode={setIsNightMode}
            onSetAgentsTarget={handleSetAgentsTarget}
          />
        </section>

        {/* Candidate Brand Center */}
        <section id="candidate-brand">
          <ProfileSection
            profile={profile}
            setProfile={setProfile}
            onAnalyze={handleAnalyzeCV}
            isAnalyzing={isAnalyzing}
          />
        </section>

        {/* Scouted openings list and tailoring board */}
        <section id="scouted-jobs">
          <JobPanel
            jobs={jobs}
            profile={profile}
            applications={applications}
            onGenerateApplication={handleGenerateApplication}
            onUpdateApplication={handleUpdateApplication}
            onApplyNow={handleApplyNow}
            isGeneratingApp={isGeneratingApp}
          />
        </section>
      </main>

      {/* Bottom Bar: System Navigation */}
      <footer className="mt-12 h-14 bg-black text-white flex items-center px-8 border-t-4 border-black gap-12 text-[10px] font-black uppercase tracking-widest select-none">
        <div className="flex gap-2 items-center text-yellow-400">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
          LIVE: DUNDER_OS COURIER SERVICE ACTIVE
        </div>
        <div className="hidden md:flex gap-6">
          <div className="cursor-pointer hover:text-yellow-400 transition">Personnel Files (CV)</div>
          <div className="cursor-pointer hover:text-yellow-400 transition">The Annex (Settings)</div>
          <div className="cursor-pointer hover:text-yellow-400 transition">Customer Service (Support)</div>
        </div>
        <div className="ml-auto opacity-50 text-[9px] font-bold">© 2026 Scranton Digital Solutions - No Refunds for Sarcasm.</div>
      </footer>
    </div>
  );

}
