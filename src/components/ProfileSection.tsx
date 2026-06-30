import React, { useState } from "react";
import { UserProfile } from "../types";
import { Sparkles, FileText, Linkedin, Briefcase, Eye, Wand2, RefreshCw } from "lucide-react";

interface ProfileSectionProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  onAnalyze: (profileData: UserProfile) => Promise<void>;
  isAnalyzing: boolean;
}

const DEMO_CV = `John Doe
Full Stack Software Engineer
Email: john.doe@email.com | Portfolio: github.com/johndoe | LinkedIn: linkedin.com/in/johndoe

SUMMARY:
Highly competent Full Stack Developer with 4 years of experience building modern web applications. Expert in React, TypeScript, Node.js, and Tailwind CSS. Passionate about writing clean, high-performance code and designing exceptional, highly intuitive user interfaces.

EXPERIENCE:
Software Engineer at TechCorp Inc. (2022 - Present)
- Designed and engineered responsive React single-page applications with TypeScript, cutting page load speeds by 35%.
- Built robust server-side APIs using Express and Node.js, integrating PostgreSQL databases.
- Collaborated with product teams to translate Figma mockups into beautiful interactive components with Tailwind CSS.

Junior Web Developer at StartupLabs (2020 - 2022)
- Created, optimized, and maintained state management architectures using Redux and React Context.
- Integrated third-party REST APIs and secure authentication flows (OAuth).
- Participated in code reviews, focusing on clean modular code and performance enhancements.

TECHNICAL SKILLS:
Languages: TypeScript, JavaScript, HTML5, CSS3, Python, SQL
Frameworks: React, Node.js, Express, Next.js
CSS/UI: Tailwind CSS, Motion/Framer, Radix UI
Databases: PostgreSQL, Firebase Firestore, SQLite
Tools: Git, Vite, esbuild, Docker`;

export default function ProfileSection({ profile, setProfile, onAnalyze, isAnalyzing }: ProfileSectionProps) {
  const [cvInput, setCvInput] = useState(profile.cvText);
  const [linkedin, setLinkedin] = useState(profile.linkedinUrl);
  const [portfolio, setPortfolio] = useState(profile.portfolioUrl);
  const [newSkill, setNewSkill] = useState("");
  const [newRole, setNewRole] = useState("");

  const handleLoadDemo = () => {
    setCvInput(DEMO_CV);
    setLinkedin("https://linkedin.com/in/dunder-mifflin-dev");
    setPortfolio("https://dundermifflin-dev-portfolio.example.com");
  };

  const handleAnalyzeClick = () => {
    const updatedProfile = {
      ...profile,
      cvText: cvInput,
      linkedinUrl: linkedin,
      portfolioUrl: portfolio,
    };
    onAnalyze(updatedProfile);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !profile.extractedSkills.includes(newSkill.trim())) {
      setProfile((prev) => ({
        ...prev,
        extractedSkills: [...prev.extractedSkills, newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  const handleAddRole = () => {
    if (newRole.trim() && !profile.targetRoles.includes(newRole.trim())) {
      setProfile((prev) => ({
        ...prev,
        targetRoles: [...prev.targetRoles, newRole.trim()],
      }));
      setNewRole("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setProfile((prev) => ({
      ...prev,
      extractedSkills: prev.extractedSkills.filter((s) => s !== skill),
    }));
  };

  const handleRemoveRole = (role: string) => {
    setProfile((prev) => ({
      ...prev,
      targetRoles: prev.targetRoles.filter((r) => r !== role),
    }));
  };

  return (
    <div className="bg-white text-black border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-sans font-black uppercase text-xl text-black flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Candidate Brand Center
          </h2>
          <p className="text-xs text-gray-600 mt-1 font-bold">
            Provide your CV, LinkedIn, and portfolio. Dwight and Jim will parse your brand to mirror it authentically.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadDemo}
          className="px-4 py-2 bg-white border-2 border-black text-black rounded-lg hover:bg-slate-100 text-xs font-mono font-black uppercase tracking-tight transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Load Demo Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Hand: Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-mono font-black text-black uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-amber-500" />
              CV / Resume Text
            </label>
            <textarea
              rows={11}
              className="w-full bg-white text-black border-2 border-black rounded-xl px-4 py-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-black resize-none leading-relaxed placeholder-gray-400 shadow-inner"
              placeholder="Paste your CV, resume, or career summary here..."
              value={cvInput}
              onChange={(e) => setCvInput(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-black text-black uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-sky-600" />
                LinkedIn URL
              </label>
              <input
                type="text"
                className="w-full bg-white text-black border-2 border-black rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                placeholder="https://linkedin.com/in/..."
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-black text-black uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                Portfolio Link
              </label>
              <input
                type="text"
                className="w-full bg-white text-black border-2 border-black rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-400"
                placeholder="https://myportfolio.dev"
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={handleAnalyzeClick}
            disabled={isAnalyzing || !cvInput.trim()}
            className="w-full py-3 bg-[#FFD700] hover:bg-yellow-400 text-black font-sans font-black uppercase text-sm rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer transition active:translate-y-[1.5px] active:shadow-[2.5px_2.5px_0px_0px_rgba(0,0,0,1)]"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-black" />
                <span>Dwight & Jim Vetting Your Profile...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 text-black" />
                <span>Let Agents Vette & Align Profile</span>
              </>
            )}
          </button>
        </div>

        {/* Right Hand: Extracted Intelligence (Only shown if extracted profile exists) */}
        <div className="bg-[#FFF7ED] border-4 border-black rounded-2xl p-5 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div>
            <h3 className="font-sans font-black uppercase text-black text-sm mb-4 flex items-center gap-2 border-b-2 border-black pb-3">
              <Eye className="w-4 h-4 text-amber-500" />
              Verified Brand Intelligence
            </h3>

            {profile.extractedSkills.length > 0 ? (
              <div className="space-y-4">
                {/* Brand description */}
                <div>
                  <h4 className="text-[10px] font-mono font-black uppercase tracking-wider text-gray-500 mb-1">
                    Authentic Professional Brand
                  </h4>
                  <p className="text-xs leading-relaxed italic bg-white border-2 border-black rounded-xl p-3 font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    &ldquo;{profile.professionalBrand}&rdquo;
                  </p>
                </div>

                {/* Extracted Skills */}
                <div>
                  <h4 className="text-[10px] font-mono font-black uppercase tracking-wider text-gray-500 mb-2">
                    Verified Skill Badges
                  </h4>
                  <div className="flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto pr-1">
                    {profile.extractedSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 text-[10px] font-mono font-black bg-white text-black px-2.5 py-1 rounded border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="text-gray-500 hover:text-red-600 ml-1 font-bold"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Add skill input */}
                  <div className="flex gap-2 mt-2">
                    <input
                      type="text"
                      className="bg-white text-black border-2 border-black rounded-lg px-2.5 py-1 text-[10px] font-mono focus:outline-none focus:ring-1 focus:ring-black flex-1 placeholder-gray-400"
                      placeholder="Add auxiliary skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="px-3 py-1 bg-black text-white hover:bg-slate-800 text-[10px] font-mono rounded font-black border-2 border-black cursor-pointer shadow-[1.5px_1.5px_0px_0px_rgba(255,255,255,1)]"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Target Roles */}
                <div>
                  <h4 className="text-[10px] font-mono font-black uppercase tracking-wider text-gray-500 mb-2">
                    Aligned Target Vacancies
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.targetRoles.map((role, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 text-[10px] font-mono font-black bg-white text-sky-600 px-2.5 py-1 rounded border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                      >
                        {role}
                        <button
                          type="button"
                          onClick={() => handleRemoveRole(role)}
                          className="text-gray-500 hover:text-red-600 ml-1 font-bold"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Add target role input */}
                  <div className="flex gap-2 mt-2">
                    <input
                      type="text"
                      className="bg-white text-black border-2 border-black rounded-lg px-2.5 py-1 text-[10px] font-mono focus:outline-none focus:ring-1 focus:ring-black flex-1 placeholder-gray-400"
                      placeholder="Add auxiliary target role..."
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddRole()}
                    />
                    <button
                      type="button"
                      onClick={handleAddRole}
                      className="px-3 py-1 bg-black text-white hover:bg-slate-800 text-[10px] font-mono rounded font-black border-2 border-black cursor-pointer shadow-[1.5px_1.5px_0px_0px_rgba(255,255,255,1)]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[200px] text-center">
                <FileText className="w-10 h-10 text-slate-800 mb-2" />
                <p className="text-xs text-stone-700 max-w-[200px] font-bold">
                  Dwight is waiting for instructions. Enter your CV details and click &ldquo;Vet & Align Profile&rdquo; to begin analysis.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t-2 border-black text-[10px] font-mono text-gray-500 font-bold flex items-center justify-between">
            <span>Status: Profile Vetting System Online</span>
            <span className="text-amber-600 font-bold">100% Sarcasm Enabled</span>
          </div>
        </div>
      </div>
    </div>
  );
}
