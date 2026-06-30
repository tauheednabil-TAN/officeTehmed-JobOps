import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured in the Secrets panel.");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. Analyze CV Endpoint
app.post("/api/analyze-cv", async (req, res) => {
  try {
    const { cvText, linkedinUrl, portfolioUrl } = req.body;
    if (!cvText) {
      return res.status(400).json({ error: "CV/Resume text is required." });
    }

    const ai = getGeminiClient();
    const prompt = `
      You are Dunder Mifflin's top hiring consultancy. Analyze the user's CV/Resume, LinkedIn profile, and portfolio details to:
      1. Extract their top 6-10 professional skills (e.g., React, TypeScript, Project Management).
      2. Identify 3-4 target roles they are highly qualified for (e.g., Frontend Engineer, Product Designer).
      3. Summarize their "Professional Brand" in 2-3 sentences. This summary should capture their core strengths and be written in a way that our sitcom agents (Michael, Dwight, Jim, Pam) can read and mirror.

      CV/Resume Text:
      ${cvText}

      LinkedIn Profile:
      ${linkedinUrl || "Not provided"}

      Portfolio Details:
      ${portfolioUrl || "Not provided"}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extractedSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of top 6-10 tech/professional skills.",
            },
            targetRoles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-4 appropriate job titles.",
            },
            professionalBrand: {
              type: Type.STRING,
              description: "A summary of their professional brand, key strengths, and unique selling points.",
            },
          },
          required: ["extractedSkills", "targetRoles", "professionalBrand"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Error analyzing CV:", error);
    res.status(500).json({ error: error.message || "Failed to analyze CV." });
  }
});

// 2. Generate Jobs Endpoint (Matches skills to mock jobs)
app.post("/api/generate-jobs", async (req, res) => {
  try {
    const { skills, targetRoles, brand } = req.body;
    
    const ai = getGeminiClient();
    const prompt = `
      Based on the following skills, target roles, and professional brand description, generate 3 highly customized job openings.
      Make them sound like real, exciting job postings (e.g., from tech startups, paper companies, or modern agencies) that the user could actually apply to.

      Skills: ${JSON.stringify(skills || [])}
      Target Roles: ${JSON.stringify(targetRoles || [])}
      Brand: ${brand || "A skilled professional"}

      For each job, provide:
      - A unique ID (e.g., job-1)
      - Title (e.g., "Senior Software Engineer")
      - Company (e.g., "Athleap", "Saber Corporation", "Wernham Hogg", or standard tech ones like "ByteDance", "Stripe")
      - Location (e.g., "Scranton, PA (Hybrid)", "New York, NY", "Remote")
      - Salary range
      - A detailed description of 3-4 sentences outlining the role
      - A list of required skills (including some that match the user's and a few stretch skills)
      - A matchScore (0-100) representing how well the user fits this role, along with a 1-sentence sitcom-like funny matchmaking explanation from Michael Scott.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              company: { type: Type.STRING },
              location: { type: Type.STRING },
              description: { type: Type.STRING },
              skillsRequired: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              matchScore: { type: Type.INTEGER },
              reasoning: { type: Type.STRING, description: "A funny sitcom-like match reasoning." },
              salary: { type: Type.STRING },
            },
            required: ["id", "title", "company", "location", "description", "skillsRequired", "matchScore", "reasoning"],
          },
        },
      },
    });

    const result = JSON.parse(response.text || "[]");
    res.json(result);
  } catch (error: any) {
    console.error("Error generating jobs:", error);
    res.status(500).json({ error: error.message || "Failed to generate jobs." });
  }
});

// 3. Generate Cover Letter and Tailor CV (by Persona)
app.post("/api/generate-application", async (req, res) => {
  try {
    const { userProfile, job, persona } = req.body;
    if (!userProfile || !job || !persona) {
      return res.status(400).json({ error: "Missing required fields: userProfile, job, or persona." });
    }

    const ai = getGeminiClient();

    let systemInstruction = "";
    if (persona === "michael") {
      systemInstruction = `
        You are Michael Scott, Regional Manager of Dunder Mifflin Scranton. You are drafting a customized Cover Letter and a Refurbished CV summary for the applicant.
        Your tone is ridiculously enthusiastic, full of corporate synergy buzzwords, and includes references to your managerial philosophies (e.g., "Somehow I Manage", "win-win-win", or holding a conference room meeting).
        IMPORTANT: Underneath the comedic, self-important sitcom styling, the cover letter MUST still contain the user's REAL skills and match the job requirements so it functions as a highly humanized, non-generic application. Keep jokes work-safe and professional yet completely hilarious.
      `;
    } else if (persona === "dwight") {
      systemInstruction = `
        You are Dwight Schrute, Assistant to the Regional Manager. You are drafting a customized Cover Letter and a Refurbished CV summary for the applicant.
        Your tone is intense, martial, direct, and hyper-logical. You talk about operational dominance, superior intellect, defense skills, and surviving any corporate downsizing.
        You describe the applicant as an elite warrior of productivity. You might include funny lines about survival, lasers, bears, or beets, but you absolutely ensure the technical resume and letter demonstrate flawless, unstoppable skill alignment for the job.
      `;
    } else if (persona === "jim") {
      systemInstruction = `
        You are Jim Halpert, Senior Sales Representative. You are drafting a customized Cover Letter and a Refurbished CV summary for the applicant.
        Your tone is casual, witty, extremely down-to-earth, and highly conversational. You write the cover letter in a highly humanized way—no robotic phrases, no "I am writing to express my interest."
        Instead, start casually: "Hey [Hiring Team], I saw the opening for [Role] and figured I'd throw my hat in." Talk about their actual skills with high emotional intelligence, making them sound like an incredibly pleasant, funny, and productive person to have in the office. It's subtle, charming, and highly effective.
      `;
    } else if (persona === "pam") {
      systemInstruction = `
        You are Pam Beesly, Office Administrator and Resident Artist. You are drafting a customized Cover Letter and a Refurbished CV summary for the applicant.
        Your tone is warm, polite, highly organized, detail-oriented, and emotionally intelligent. You focus on collaboration, design details, clean structure, and warm relations.
        You make the applicant sound like the perfect puzzle piece that will elevate the company's culture and operational flow.
      `;
    } else {
      systemInstruction = `
        You are Creed Bratton, Quality Assurance specialist. You are drafting a customized Cover Letter and a Refurbished CV summary for the applicant.
        Your tone is slightly mysterious, chaotic, refers to weird past jobs (e.g. scuba diving, grass-roots marketing in the 60s), but is surprisingly effective. It's memorable, a bit rogue, but keeps the real technical skills perfectly tailored to show they are a rogue genius.
      `;
    }

    const prompt = `
      Create a customized Cover Letter and a Refurbished CV for this job application.
      The output must be returned as JSON with "coverLetter" (markdown formatted) and "refurbishedCv" (a tailored markdown summary or adjusted skills/profile section of the CV).

      Applicant Brand & Details:
      ${userProfile.professionalBrand}
      CV Text:
      ${userProfile.cvText}

      Job Listing:
      Title: ${job.title}
      Company: ${job.company}
      Description: ${job.description}
      Skills Required: ${JSON.stringify(job.skillsRequired)}

      Remember to write strictly in your specified character persona (${persona.toUpperCase()}), but ensure the user's real skills are represented authentically and professionally so they stand out as a top-tier candidate. The cover letter should be humanized and unique!
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            coverLetter: {
              type: Type.STRING,
              description: "The complete cover letter formatted in elegant Markdown.",
            },
            refurbishedCv: {
              type: Type.STRING,
              description: "The refurbished and tailored resume text formatted in clean Markdown.",
            },
          },
          required: ["coverLetter", "refurbishedCv"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Error generating application materials:", error);
    res.status(500).json({ error: error.message || "Failed to generate application." });
  }
});

// Vite Middleware & Static Asset Hosting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static serving configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
