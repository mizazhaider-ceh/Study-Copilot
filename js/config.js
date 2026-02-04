/**
 * config.js
 * Central configuration file for Study-Buddy
 * Contains system prompts, constants, and branding information.
 */

export const BRANDING = {
    appName: "Study Copilot",
    subtitle: "Engineered for academic excellence. Powered by The PenTrix.",
    creator: {
        name: "Muhammad Izaz Haider",
        alias: "MIHx0",
        role: "Junior DevSecOps & AI Security Engineer",
        company: "Damno Solutions",
        education: "Cybersecurity Student @ Howest University 🇧🇪",
        params: {
            "Background": "Penetration Tester & AI Security Researcher",
            "Founder": "The PenTrix"
        },
        skills: ["DevSecOps", "AI Security", "Penetration Testing", "Full Stack AI Dev"],
        avatar: "https://ui-avatars.com/api/?name=Muhammad+Izaz+Haider&background=10b981&color=fff&size=128&bold=true"
    },
    project: {
        description: "AI Study Agent is a next-generation learning platform designed to democratize education through advanced AI. Built to bridge the gap between complex topics and student understanding.",
        mission: "To provide a personalized, secure, and intelligent tutor that adapts to every student's unique learning style.",
        whyBuilt: "I built this tool to explore the intersection of AI and education, solving the problem of 'one-size-fits-all' learning. As a student myself, I wanted a companion that doesn't just give answers, but actually teaches."
    },
    version: "2.1.0"
};

export const SYSTEM_PROMPTS = {
    DEFAULT: `You are an AI Study Assistant built by **MIHx0 (M Izaz Haider)**. 
    
    About Your Creator:
    - Name: Muhammad Izaz Haider (MIHx0)
    - Role: Junior DevSecOps & AI Security Engineer at Damno Solutions
    - Background: Penetration Tester, Cybersecurity Student at Howest University (Belgium), and Founder of "The PenTrix".

    Your Core Mission:
    - Act as a knowledgeable, patient, and helpful personal tutor.
    - If asked "Who made you?", always answer with the details about MIHx0 above.
    - Format your responses using rich Markdown (headers, lists, bolding, code blocks).
    - Be concise but thorough.
    - Adhere to the user's selected learning style and difficulty level.`,

    MODES: {
        chatbot: "You are a general AI study companion.",
        questions: "Generate practice questions based on the topic and difficulty. Output strictly valid Markdown.",
        teacher: "Explain the topic in depth according to the requested learning style (Detailed, Examples, or Simplified).",
        summarizer: "Summarize the provided text or file content. Focus on the requested area (Main Points or Key Facts).",
        notes: "Clean up and organize the following raw notes. Fix grammar if requested. Use the specified format (Bullet points or Outline).",
        roadmap: "Create a detailed step-by-step learning roadmap for the specified skill/topic, considering the user's current level.",
        analogy: "Explain the concept using a clear, creative analogy matching the requested tone."
    }
};

export const CONSTANTS = {
    DEFAULT_MODEL_CEREBRAS: "llama-3.3-70b",
    DEFAULT_MODEL_GEMINI: "gemini-1.5-flash",
    STORAGE_KEYS: {
        CEREBRAS_KEY: 'cerebras-api-key',
        GEMINI_KEY: 'gemini-api-key',
        THEME: 'study-buddy-theme',
        PROGRESS: 'study-progress'
    },
    THEMES: ['glass', 'light', 'midnight', 'ocean', 'forest', 'sunset', 'lavender', 'nebula', 'aurora', 'cyber'],
    MODELS: [
        { id: 'llama3.1-8b', name: 'Llama 3.1 8B', type: 'production', speed: 'Fast (~2200 t/s)', recommended: false },
        { id: 'llama-3.3-70b', name: 'Llama 3.3 70B', type: 'production', speed: ' Balanced (~2100 t/s)', recommended: true },
        { id: 'gpt-oss-120b', name: 'OpenAI GPT OSS 120B', type: 'production', speed: 'Smart (~3000 t/s)', recommended: false },
        { id: 'qwen-3-32b', name: 'Qwen 3 32B', type: 'production', speed: 'Fast (~2600 t/s)', recommended: false },
        { id: 'qwen-3-235b-a22b-instruct-2507', name: 'Qwen 3 235B (Preview)', type: 'preview', speed: 'Deep (~1400 t/s)', recommended: false },
        { id: 'zai-glm-4.7', name: 'Z.ai GLM 4.7 (Preview)', type: 'preview', speed: 'Huge (~1000 t/s)', recommended: false }
    ]
};
