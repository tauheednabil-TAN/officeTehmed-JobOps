import React, { useState } from "react";
import { JobListing, Application, UserProfile, Agent } from "../types";
import { Briefcase, MapPin, DollarSign, BadgePercent, ChevronRight, Download, Edit3, Send, CheckCircle2, User, Eye, Sparkles, RefreshCw } from "lucide-react";
import FullBodyAgent from "./FullBodyAgent";

interface JobPanelProps {
  jobs: JobListing[];
  profile: UserProfile;
  applications: Application[];
  onGenerateApplication: (job: JobListing, persona: "michael" | "dwight" | "jim" | "pam" | "creed") => Promise<void>;
  onUpdateApplication: (appId: string, updatedFields: Partial<Application>) => void;
  onApplyNow: (appId: string) => void;
  isGeneratingApp: boolean;
}

export default function JobPanel({
  jobs,
  profile,
  applications,
  onGenerateApplication,
  onUpdateApplication,
  onApplyNow,
  isGeneratingApp,
}: JobPanelProps) {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(jobs[0]?.id || null);
  const [selectedPersona, setSelectedPersona] = useState<"michael" | "dwight" | "jim" | "pam" | "creed">("jim");
  const [activeTab, setActiveTab] = useState<"coverLetter" | "refurbishedCv">("coverLetter");
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];
  const activeApp = applications.find((app) => app.jobId === selectedJob?.id);

  const handleStartDrafting = async () => {
    if (!selectedJob) return;
    await onGenerateApplication(selectedJob, selectedPersona);
    setIsEditing(false);
  };

  const handleEditClick = () => {
    if (!activeApp) return;
    setEditText(activeTab === "coverLetter" ? activeApp.coverLetter : activeApp.refurbishedCv);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!activeApp) return;
    onUpdateApplication(activeApp.id, {
      [activeTab]: editText,
    });
    setIsEditing(false);
  };

  // Convert simple markdown elements to HTML for Microsoft Word parsing
  const markdownToHtml = (markdown: string) => {
    let html = markdown
      .replace(/\n/g, "<br />")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/### (.*?)(<br \/>|$)/g, "<h3>$1</h3>")
      .replace(/## (.*?)(<br \/>|$)/g, "<h2>$1</h2>")
      .replace(/# (.*?)(<br \/>|$)/g, "<h1>$1</h1>");
    return html;
  };

  // Natively download the document as a true Microsoft Word (.doc) readable file
  const handleDownloadDoc = (type: "cl" | "cv") => {
    if (!activeApp || !selectedJob) return;

    const content = type === "cl" ? activeApp.coverLetter : activeApp.refurbishedCv;
    const fileName = type === "cl" 
      ? `Cover_Letter_${selectedJob.company.replace(/\s+/g, "_")}.doc` 
      : `Tailored_Resume_${selectedJob.company.replace(/\s+/g, "_")}.doc`;

    const htmlContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <title>${type === "cl" ? "Cover Letter" : "Tailored Resume"}</title>
        <style>
          body {
            font-family: 'Calibri', 'Arial', sans-serif;
            font-size: 11pt;
            line-height: 1.5;
            color: #333333;
            margin: 1in;
          }
          h1 { font-size: 20pt; color: #1e3a8a; margin-bottom: 5px; }
          h2 { font-size: 15pt; color: #0f172a; border-bottom: 1px solid #ddd; padding-bottom: 3px; margin-top: 15px; }
          h3 { font-size: 12pt; color: #1e293b; margin-top: 10px; }
          p { margin-bottom: 10px; }
          strong { font-weight: bold; }
        </style>
      </head>
      <body>
        ${markdownToHtml(content)}
      </body>
      </html>
    `;

    const blob = new Blob(["\ufeff" + htmlContent], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (jobs.length === 0) {
    return (
      <div className="bg-white text-black border-4 border-black rounded-2xl p-8 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <Briefcase className="w-12 h-12 text-slate-700 mx-auto mb-3" />
        <h3 className="font-sans font-black uppercase text-black text-lg">No appropriate jobs found yet</h3>
        <p className="text-xs text-gray-600 max-w-sm mx-auto mt-2 font-bold">
          Submit and analyze your CV first! Michael, Dwight, and Jim will automatically scout suitable target vacancies aligned to your verified skills.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Column A: Job list (Left Hand) */}
      <div className="xl:col-span-4 space-y-3">
        <h3 className="font-sans font-black uppercase text-black text-sm px-1 flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-amber-500" />
          Scouted Target Vacancies
        </h3>
        <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
          {jobs.map((job) => {
            const isSelected = job.id === selectedJobId;
            const app = applications.find((a) => a.jobId === job.id);
            
            return (
              <div
                key={job.id}
                onClick={() => {
                  setSelectedJobId(job.id);
                  setIsEditing(false);
                }}
                className={`p-4 rounded-xl border-2 border-black transition-all duration-200 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[4.5px_4.5px_0px_0px_rgba(0,0,0,1)] ${
                  isSelected
                    ? "bg-[#FFD700] text-black"
                    : "bg-white text-black hover:bg-stone-50"
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-sans font-black text-black text-sm line-clamp-1 uppercase tracking-tight">{job.title}</h4>
                  <span className="text-[10px] font-mono font-black border-2 border-black px-1.5 py-0.5 rounded flex items-center gap-1 bg-white text-black">
                    <BadgePercent className="w-3.5 h-3.5 text-amber-500" />
                    {job.matchScore}%
                  </span>
                </div>
                <p className="text-xs text-slate-800 font-bold mt-0.5">{job.company}</p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 text-[10px] text-slate-700 font-mono font-bold">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {job.location}
                  </span>
                  {job.salary && (
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-slate-500" />
                      {job.salary}
                    </span>
                  )}
                </div>

                {app && (
                  <div className="mt-3 pt-2.5 border-t-2 border-black flex items-center justify-between text-[9px] font-mono uppercase tracking-wider font-black">
                    <span className="text-slate-600 flex items-center gap-1">
                      Agent: <strong className="text-black bg-white px-1.5 py-0.2 border border-black rounded">{app.persona}</strong>
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded border border-black ${
                        app.status === "submitted"
                          ? "bg-emerald-300 text-black"
                          : "bg-amber-300 text-black"
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Column B: Active Job details & Generator (Right Hand) */}
      <div className="xl:col-span-8 bg-white text-black border-4 border-black rounded-2xl p-6 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {selectedJob && (
          <div className="space-y-6 flex-1">
            {/* Header details */}
            <div className="border-b-2 border-black pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-sans font-black text-black text-lg uppercase tracking-tight">{selectedJob.title}</h3>
                  <p className="text-sm text-slate-700 font-bold mt-0.5">{selectedJob.company}</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono font-black text-black bg-white px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {selectedJob.location}
                  </span>
                  {selectedJob.salary && (
                    <span className="flex items-center gap-1 border-l-2 border-black pl-3">
                      <DollarSign className="w-3.5 h-3.5 text-slate-500" />
                      {selectedJob.salary}
                    </span>
                  )}
                </div>
              </div>

              {/* Michael's Sarcastic Match reasoning */}
              <div className="mt-4 p-3 bg-[#FFF7ED] border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-lg shrink-0 border-2 border-black">
                    👔
                  </div>
                  <div>
                    <h5 className="text-[10px] font-mono font-black uppercase tracking-wider text-[#4F46E5]">
                      Michael Scott&apos;s Match Scorecard
                    </h5>
                    <p className="text-xs text-slate-800 font-bold leading-relaxed italic mt-0.5">
                      &ldquo;{selectedJob.reasoning}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* If application draft doesn't exist: Agent Selector Panel */}
            {!activeApp ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-3 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-amber-500" />
                    Assign Sitcom Agent to Draft Your Materials
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {[
                      { id: "jim", name: "Jim Halpert", emoji: "😏", color: "#60a5fa", desc: "Casual, witty, 100% human-like, charming cover letter.", role: "", gridX: 0, gridY: 0, targetX: 0, targetY: 0, statusText: "" },
                      { id: "dwight", name: "Dwight Schrute", emoji: "🧑‍🌾", color: "#34d399", desc: "Intense, military direct, perfect technical alignment.", role: "", gridX: 0, gridY: 0, targetX: 0, targetY: 0, statusText: "" },
                      { id: "michael", name: "Michael Scott", emoji: "👔", color: "#38bdf8", desc: "Super enthusiastic, synergy buzzwords, hilarious manager jokes.", role: "", gridX: 0, gridY: 0, targetX: 0, targetY: 0, statusText: "" },
                      { id: "pam", name: "Pam Beesly", emoji: "🎨", color: "#f472b6", desc: "Polite, structured, beautifully aesthetic and warm.", role: "", gridX: 0, gridY: 0, targetX: 0, targetY: 0, statusText: "" },
                      { id: "creed", name: "Creed Bratton", emoji: "🕵️‍♂️", color: "#c084fc", desc: "Slightly mysterious, chaotic but strangely a genius.", role: "", gridX: 0, gridY: 0, targetX: 0, targetY: 0, statusText: "" },
                    ].map((agent) => (
                      <div
                        key={agent.id}
                        onClick={() => setSelectedPersona(agent.id as any)}
                        className={`p-3 rounded-xl border-2 border-black transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                          selectedPersona === agent.id
                            ? "bg-[#FFD700] text-black ring-2 ring-black"
                            : "bg-white text-black hover:bg-stone-50"
                        }`}
                      >
                        <div>
                          <div className="flex flex-col items-center text-center mb-3">
                            <div className="h-16 flex items-center justify-center">
                              <FullBodyAgent agent={agent as Agent} isSelected={selectedPersona === agent.id} isNightMode={false} />
                            </div>
                            <span className="font-sans font-black text-black text-xs uppercase tracking-tight mt-1">{agent.name}</span>
                          </div>
                          <p className="text-[10px] text-gray-700 font-bold leading-normal text-center">{agent.desc}</p>
                        </div>
                        <div className="mt-2.5 pt-2 border-t-2 border-black text-[8px] font-mono font-black text-black text-center uppercase">
                          {selectedPersona === agent.id ? "★ Assigned" : "Select Agent"}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStartDrafting}
                  disabled={isGeneratingApp}
                  className="w-full py-3.5 bg-[#4F46E5] hover:bg-indigo-700 text-white font-sans font-black uppercase text-sm rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer transition active:translate-y-[1.5px] active:shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)]"
                >
                  {isGeneratingApp ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>Agent is typing furiously in MS Word...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 fill-white text-white" />
                      <span>Draft Custom Application Materials Now</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* Draft material display area */
              <div className="space-y-4 flex flex-col h-full">
                {/* Tabs selection */}
                <div className="flex items-center justify-between border-b-2 border-black pb-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setActiveTab("coverLetter"); setIsEditing(false); }}
                      className={`px-4 py-1.5 text-xs font-mono font-black uppercase rounded-lg border-2 border-black transition shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] ${
                        activeTab === "coverLetter"
                          ? "bg-[#FFD700] text-black"
                          : "bg-white text-black hover:bg-gray-100"
                      }`}
                    >
                      Cover Letter
                    </button>
                    <button
                      onClick={() => { setActiveTab("refurbishedCv"); setIsEditing(false); }}
                      className={`px-4 py-1.5 text-xs font-mono font-black uppercase rounded-lg border-2 border-black transition shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] ${
                        activeTab === "refurbishedCv"
                          ? "bg-[#FFD700] text-black"
                          : "bg-white text-black hover:bg-gray-100"
                      }`}
                    >
                      Refurbished Resume
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <div className="flex gap-1.5">
                        <button
                          onClick={handleSaveEdit}
                          className="px-2.5 py-1 bg-[#FFD700] border-2 border-black text-black text-[10px] font-mono font-black uppercase rounded shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setIsEditing(false)}
                          className="px-2.5 py-1 bg-white border-2 border-black text-black text-[10px] font-mono font-black uppercase rounded shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={handleEditClick}
                        className="px-2.5 py-1 bg-white border-2 border-black text-black text-[10px] font-mono font-black uppercase rounded shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 cursor-pointer transition"
                      >
                        <Edit3 className="w-3 h-3 text-black" /> Edit Draft
                      </button>
                    )}
                    <button
                      onClick={() => handleDownloadDoc(activeTab === "coverLetter" ? "cl" : "cv")}
                      className="px-2.5 py-1 bg-white border-2 border-black text-black text-[10px] font-mono font-black uppercase rounded shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1 cursor-pointer transition"
                    >
                      <Download className="w-3 h-3 text-black" /> Download .doc
                    </button>
                  </div>
                </div>

                {/* Editor or text viewing box */}
                <div className="flex-1 min-h-[300px]">
                  {isEditing ? (
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full h-full min-h-[300px] bg-white text-black p-4 rounded-xl border-2 border-black font-mono text-xs focus:outline-none focus:ring-2 focus:ring-black resize-y leading-relaxed shadow-inner"
                    />
                  ) : (
                    <div className="bg-stone-50 border-2 border-black rounded-xl p-5 max-h-[350px] overflow-y-auto text-xs text-black font-mono leading-relaxed whitespace-pre-wrap select-text shadow-inner">
                      {activeTab === "coverLetter" ? activeApp.coverLetter : activeApp.refurbishedCv}
                    </div>
                  )}
                </div>

                {/* Submit Permission Panel */}
                <div className="border-t-2 border-black pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-[10px] font-mono text-slate-700 font-bold leading-normal max-w-sm">
                    {activeApp.status === "submitted" ? (
                      <span className="text-emerald-600 font-black flex items-center gap-1 uppercase tracking-tight">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Application submitted successfully at {activeApp.appliedAt}!
                      </span>
                    ) : (
                      <span>
                        Status: <strong className="text-amber-600 font-black">DRAFT PREPARED.</strong> You can edit the material above, download it as a Microsoft Word file, or grant Dwight permission to file the application.
                      </span>
                    )}
                  </div>

                  {activeApp.status !== "submitted" && (
                    <button
                      onClick={() => onApplyNow(activeApp.id)}
                      className="px-5 py-3 bg-[#10B981] hover:bg-emerald-600 text-white font-sans font-black uppercase text-xs rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition flex items-center gap-1.5 cursor-pointer active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <Send className="w-3.5 h-3.5 text-white" />
                      Grant Permission & Apply Now
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
