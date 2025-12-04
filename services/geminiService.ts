import { GoogleGenAI } from "@google/genai";
import { AppConfig } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGASPrompt = async (config: AppConfig): Promise<string> => {
  const modelId = "gemini-2.5-flash";
  
  const prompt = `
    Create a highly detailed, professional prompt in Thai language. 
    This prompt will be used by a user to ask an AI to generate a complete Google Apps Script Web Application.

    Project Details provided by user:
    - App Name: ${config.appName}
    - Concept/Description: ${config.description}
    - Google Sheet ID (Database): ${config.sheetId || '[User will insert ID here]'}
    - Google Drive ID (Storage): ${config.driveId || '[User will insert ID here]'}
    - Visual Style: ${config.style}
    - Theme Colors: Primary(${config.colors.primary}), Secondary(${config.colors.secondary}), Accent(${config.colors.accent})
    - Special Conditions: ${config.conditions}

    The generated prompt MUST explicitly instruct the target AI to:
    1. Write code for Google Apps Script (GAS).
    2. Split the code into exactly 4 main files: 
       - Code.gs (Server-side logic)
       - index.html (Main layout)
       - css.html (Styles)
       - js.html (Client-side logic)
    3. Create a separate script function in Code.gs to "setup" the Google Sheet (create headers, sheets) automatically using the provided Sheet ID.
    4. Use the provided Google Drive ID to handle file uploads/storage if required by the description.
    5. Implement the UI using Tailwind CSS (via CDN) matching the "${config.style}" style and specified colors.
    6. Ensure the app is responsive and looks professional.
    7. Explain how to deploy the web app.

    Output format:
    Return ONLY the prompt text in Thai. Do not add markdown code blocks around the entire output, just the raw text so it can be copied easily.
    Structure the output logically:
    - Context (Role of the AI)
    - Requirement Summary
    - Technical Specifications (Files, IDs)
    - UI/UX Design Requirements
    - Functional Logic (based on description)
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text || "ขออภัย เกิดข้อผิดพลาดในการสร้าง Prompt กรุณาลองใหม่อีกครั้ง";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate prompt via Gemini.");
  }
};