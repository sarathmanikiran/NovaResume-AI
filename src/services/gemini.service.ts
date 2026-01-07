import { Injectable } from '@angular/core';
import { GoogleGenAI, Type } from '@google/genai';
import { ResumeData, AtsResult } from './types';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  private get resumeSchema() {
    return {
      type: Type.OBJECT,
      properties: {
        fullName: { type: Type.STRING },
        targetRole: { type: Type.STRING },
        contact: {
          type: Type.OBJECT,
          properties: {
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            linkedin: { type: Type.STRING },
            location: { type: Type.STRING }
          }
        },
        summary: { type: Type.STRING },
        skills: { type: Type.ARRAY, items: { type: Type.STRING } },
        experience: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              company: { type: Type.STRING },
              role: { type: Type.STRING },
              duration: { type: Type.STRING },
              bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        },
        education: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              institution: { type: Type.STRING },
              degree: { type: Type.STRING },
              year: { type: Type.STRING }
            }
          }
        },
        projects: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              techStack: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      }
    };
  }

  async generateResume(userInput: any): Promise<ResumeData> {
    const prompt = `
      Create a professional, top-tier resume based on this structured input: ${JSON.stringify(userInput)}.
      - Use strong action verbs.
      - Make it ATS friendly.
      - Focus on impact and metrics.
      - If data is missing (like dates), make reasonable professional placeholders or omit if unnecessary.
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: this.resumeSchema
      }
    });

    return JSON.parse(response.text) as ResumeData;
  }

  // NEW: Generate from natural language prompt
  async generateResumeFromPrompt(userPrompt: string): Promise<ResumeData> {
    const prompt = `
      Create a professional, top-tier resume based on this description: "${userPrompt}".
      - Infer the role, skills, and experience from the description.
      - Hallucinate reasonable details (dates, specific metrics) to make it a complete, high-quality template if the prompt is vague.
      - Use strong action verbs and ATS best practices.
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: this.resumeSchema
      }
    });

    return JSON.parse(response.text) as ResumeData;
  }

  async upgradeResume(oldResumeText: string): Promise<ResumeData> {
    const prompt = `
      Act as a senior career coach. Rewrite and upgrade this resume text to be world-class.
      - Fix weak language.
      - Add measurable outcomes where possible.
      - Improve structure.
      Original Text: ${oldResumeText}
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: this.resumeSchema
      }
    });

    return JSON.parse(response.text) as ResumeData;
  }

  // Renamed from parseLinkedIn to be more generic, as we use it for ATS Analysis extraction too
  async extractDataFromText(text: string): Promise<ResumeData> {
    const prompt = `
      Extract structured resume data from this text. 
      - Do NOT rewrite or hallucinate content significantly, just structure the existing info.
      - Convert "About" to a professional summary.
      - Extract experience, education, and skills.
      - Format strictly as the JSON schema provided.
      Text: ${text}
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: this.resumeSchema
      }
    });

    return JSON.parse(response.text) as ResumeData;
  }

  async calculateAtsScore(resume: ResumeData): Promise<AtsResult> {
    const prompt = `
      Act as a Senior Technical Recruiter and ATS Expert. Perform a deep-dive audit of this resume.
      Target Role: ${resume.targetRole || 'Inferred from content'}
      Resume JSON: ${JSON.stringify(resume)}

      Tasks:
      1. Score (0-100): Evaluate based on quantifiable impact, keyword optimization, and clarity.
      2. Missing Keywords: Identify 5-10 specific hard skills, tools, or certifications crucial for the ${resume.targetRole} role that are missing.
      3. Actionable Suggestions: Provide specific improvements.
         - Identify weak bullet points (e.g., "Responsible for X") and suggest powerful alternatives (e.g., "Spearheaded X resulting in Y% efficiency gain").
         - Suggest structural changes if needed.
      4. Summary Feedback: detailed breakdown of the resume's specific strengths (what stands out) and weaknesses (what will get it rejected).
      5. Strength Level: Low, Medium, High, or Elite.
    `;

    const schema = {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.NUMBER },
        keywordsMissing: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
        summaryFeedback: { type: Type.STRING },
        strengthLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Elite'] }
      }
    };

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema
      }
    });

    return JSON.parse(response.text) as AtsResult;
  }
}
