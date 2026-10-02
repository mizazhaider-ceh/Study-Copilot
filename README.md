# 🔥 Study Copilot v2.1

<div align="center">

![Study Copilot Banner](https://img.shields.io/badge/Study--Copilot-v2.1-00f3ff?style=for-the-badge&logo=openai&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![AI Powered](https://img.shields.io/badge/AI-Cerebras%20%7C%20Gemini-ff6b6b?style=for-the-badge&logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&duration=4000&pause=1000&color=00F3FF&center=true&vCenter=true&width=600&lines=Next-Gen+AI+Study+Assistant;Chat+%2B+Teacher+%2B+Quiz+Generator;Built+by+a+Student+For+Students;Powered+by+Llama+3.3+%26+Gemini" alt="Typing SVG" />

### **🧠 The Context-Aware AI Tutor**

*Professional-grade educational platform blending advanced AI with a distraction-free glassmorphism UI.*

**Created with ❤️ by [Muhammad Izaz Haider](https://linkedin.com/in/muhammad-izaz-haider-091639314)**

[🚀 Quick Start](#-quick-start) • [✨ Features](#-features) • [📸 Screenshots](#-screenshots) • [🔧 Installation](#-installation) • [👤 About Me](#-the-story-behind-study-copilot)

---

![Stars](https://img.shields.io/github/stars/mizazhaider-ceh/Study-Copilot?style=social)
![Forks](https://img.shields.io/github/forks/mizazhaider-ceh/Study-Copilot?style=social)
![Issues](https://img.shields.io/github/issues/mizazhaider-ceh/Study-Copilot)

</div>

---

## 🎯 What is Study Copilot?

<div align="center">

**Study Copilot** is an all-in-one intelligent study environment designed to replace the fragmented stack of tools students use today. It combines a conversational AI tutor, an automated quiz generator, and a smart document analyzer into a single, cohesive, and beautiful web application.

</div>

<div align="center">
<table>
<tr>
<td align="center" width="50%">

### 🔥 The Evolution

```
v1.0 → Basic Chatbot (Gemini Only)
v2.0 → UI Overhaul + Multiple Tools
v2.1 → Multi-Model (Cerebras) + Doc Uploads ← You are here!
```

</td>
<td align="center" width="50%">

### 💡 Why Study Copilot?

🚀 **All-in-One** - Chat, Quiz, Summarize in one tab<br>
🧠 **Context-Aware** - Reads your uploaded PDFs<br>
🎨 **Glass UI** - Stunning, distraction-free design<br>
⚡ **Lightning Fast** - Powered by Cerebras (~2000 t/s)

</td>
</tr>
</table>
</div>

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/mizazhaider-ceh/Study-Copilot.git
cd Study-Copilot

# No npm install needed! (It's Pure JS)

# Launch the app
# Open index.html in your browser
# OR use a local server (Recommended)
npx http-server .
```

> 💡 **Pro Tip**: Use VS Code's "Live Server" extension for the smoothest experience.

---

## 📁 Project Structure

```
Study-Copilot/
├── index.html              # Main application entry
├── sw.js                   # Service worker (offline caching, PWA)
├── manifest.json           # PWA manifest
├── LICENSE                 # MIT license
├── README.md                # This file
├── css/                    # Stylesheets (variables, base, layout, components, markdown, animations)
├── images/                 # Logo + profile artwork
├── pages/                  # Static pages: demo, docs, api, features, changelog, privacy, terms, contact
└── js/                     # Core logic (ES modules)
    ├── main.js             # App initialization & event wiring
    ├── config.js           # Constants, system prompts & branding
    ├── state.js            # Custom state management
    ├── features/
    │   ├── chatbot.js      # AI chat interface (+ Markdown chat export)
    │   ├── tools.js        # Teacher, quiz, summarizer, notes, roadmap, analogy
    │   ├── history.js      # LocalStorage conversation history
    │   └── progress.js     # Study streak / session tracker
    ├── services/
    │   ├── api.js          # Cerebras & Gemini integration
    │   ├── file-processor.js # PDF / HTML / Word text extraction
    │   └── storage.js      # LocalStorage persistence wrapper
    └── ui/
        ├── dom.js          # DOM helpers (markdown render, HTML escaping)
        ├── modal.js        # Modal system
        ├── theme.js        # 10-theme manager
        └── toast.js        # Toast notifications
```

---

## ✨ Features

<div align="center">
<table>
<tr>
<td align="left" valign="top" width="50%">

### 🌐 Modern Web Interface

✅ **Glassmorphism Design** - Blur-enhanced, premium UI<br>
✅ **10+ Dynamic Themes** - Midnight, Cyber, Ocean...<br>
✅ **Mobile Responsive** - Works perfectly on any device<br>
✅ **Zero-Lag Input** - Optimized for instant interaction<br>
✅ **Local Privacy** - Keys stored only in your browser

</td>
<td align="left" valign="top" width="50%">

### 🧠 Dual-Core AI Engine

✅ **Cerebras Inference** - Llama 3.3 70B @ ~2000 t/s<br>
✅ **Google Gemini** - 1.5 Flash as powerful fallback<br>
✅ **Model Switcher** - Toggle between Llama, Qwen, GPT<br>
✅ **Context Awareness** - Remembers your active topic<br>
✅ **Smart Prompts** - System-level persona injection

</td>
</tr>
</table>
</div>

<br>

### 📚 Intelligent Study Modules

<div align="center">

| Module | Description | Capability |
|:------:|:-----------:|:-----:|
| 🤖 **AI Chatbot** | Full conversational tutor | 💬 Context-aware Q&A |
| 📝 **Question Generator** | Automated exam creator | 📄 **PDF/Doc Upload Support** |
| 🔍 **Doc Q&A** | Chat with your textbook | 🧠 RAG-lite Document Analysis |
| 👨‍🏫 **AI Teacher** | Smart topic explainer | 🎓 3 Modes: Simple, Detailed, Analogy |
| ⚡ **Summarizer** | Content condenser | 📌 Extracts Key Facts & Vocabulary |
| 🗒️ **Notes Enhancer** | Raw note organizer | ✏️ Formats & Structures Ideas |

</div>

---

## 📚 Deep Dives & Documentation

Want to understand the "Why" and "How" behind this project? Read our focused reports:

-   **[🚀 The Journey & Manifesto](STUDY_COPILOT_JOURNEY.md)**: The personal story of why this tool exists, the philosophy behind it, and the full feature breakdown.
-   **[📉 Development Impact Report](DEVELOPMENT_IMPACT.md)**: A detailed technical breakdown of how each phase (Logic, UI, Intelligence) solved specific problems and saved hours of study time.

---

## 🔧 Installation

### Prerequisites
- Modern Web Browser (Chrome, Edge, Firefox, Safari)
- Internet Connection (for AI API access)
- (Optional) **Cerebras** or **Gemini** API Key

### Step-by-Step

```bash
# 1. Clone repository
git clone https://github.com/mizazhaider-ceh/Study-Copilot.git
cd Study-Copilot

# 2. Open the application
# Simply double-click index.html
```

### 🤖 Get Your Free API Key
1. **Cerebras**: Go to https://cloud.cerebras.ai/ (Fastest)
2. **Gemini**: Go to https://aistudio.google.com/ (Reliable)
3. Enter key in **Settings** inside the app.

> 💡 **Why Cerebras?** It runs Llama 3.3 70B at speeds that make the AI feel like it's thinking in real-time.

---

## 🎯 Usage

### Question Generator (with File Upload)
1. Navigate to **Question Generator** tab.
2. Click **Upload Document** and select your PDF/Word lecture notes.
3. (Optional) Type a specific topic to focus on.
4. Click **Generate Questions**.
5. *Result*: The AI reads your specific document and creates a custom test for you.

### Chat with Document
1. Upload your file in the Question Generator.
2. Scroll down to **"Ask Specific Question"**.
3. Ask: *"What is the main conclusion of this paper?"*
4. *Result*: Instance answer based *only* on your file.

### AI Teacher
1. Go to **AI Teacher**.
2. Type a topic (e.g., "Quantum Entanglement").
3. Select Style: **Detailed**, **Simplified**, or **Analogy**.
4. *Result*: A perfect explanation tailored to your mental model.

---

## ⚙️ Configuration

### Model Switcher
You are not stuck with one brain. Go to **Settings** and choose:
-   **Llama 3.3 70B** (Recommended: Smart & Fast)
-   **Llama 3.1 8B** (Ultra-Fast)
-   **OpenAI GPT-OSS 120B** (Dense Knowledge)
-   **Qwen 3** & **GLM 4.7** (Cutting-edge Previews)

### Custom Themes
Personalize your study space. Choose from:
*Glass, Light, Midnight, Ocean, Forest, Sunset, Lavender, Nebula, Aurora, Cyber.*

---

## 🛡️ Privacy & Security

✅ **Client-Side Only** - No proprietary backend server reading your data.  
✅ **Local Storage** - Your API keys live in your browser's `localStorage`.  
✅ **Direct Connection** - Requests go straight from your browser to the AI provider.  

---

## 👤 The Story Behind Study Copilot

<div align="center">

### 🚀 From Frustrated Student to AI Engineer

</div>

> *"Education is not the filling of a pail, but the lighting of a fire."*

**Study Copilot** started as a personal solution to a universal problem: **Academic Overwhelm**. As a cybersecurity student, I found myself with 50 browser tabs open—one for summarizing, one for quizzing, one for searching—and I realized the tool I needed didn't exist.

I wanted a "Copilot"—someone sitting next to me who had read every book, knew every fact, and could test me on my own notes instantly.

### 📍 The Journey

<div align="center">

| Phase | What I Built | Why |
|:-----:|:------------:|:---:|
| **v1.0** | Simple Gemini Wrapper | Proof of Concept |
| **v2.0** | Glassmorphism UI | Tools need to be beautiful |
| **v2.1** | Context-Aware Engine | Generic AI wasn't enough |

</div>

### 💡 Philosophy

```
✅ Synthesis over search
✅ Active recall over passive reading
✅ Deep work over distraction
✅ "If you can't explain it simply, you don't understand it well enough."
```

---

## 👤 Author

<div align="center">

<img src="images/profile.png" width="150" style="border-radius: 50%;" alt="Muhammad Izaz Haider"/>

### **Muhammad Izaz Haider**

**Junior DevSecOps & AI Security Engineer** @ Damno Solutions  
**Penetration Tester** | **Cybersecurity Student** @ Howest University 🇧🇪  
**AI Security Researcher** | **Founder** @ The PenTrix  

---

🇵🇰 → 🇧🇪 *From a small Pakistani village to the European tech frontier.*

*Built on coffee, code, and curiosity.* ☕

---

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Muhammad%20Izaz%20Haider-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/muhammad-izaz-haider-091639314/)
[![GitHub](https://img.shields.io/badge/GitHub-mizazhaider--ceh-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mizazhaider-ceh)
[![Email](https://img.shields.io/badge/Email-Contact%20Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mizazhaiderceh@gmail.com)

</div>

---

<div align="center">

### ⭐ Star this repo if it helps you study smarter!

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=24&duration=3000&pause=1000&color=00FF9D&center=true&vCenter=true&width=500&lines=Study+Copilot+v2.1;Knowledge+Democratized;Built+with+%E2%9D%A4%EF%B8%8F+by+MIHx0" alt="Footer" />

**Made with ❤️ by Muhammad Izaz Haider**

*"The best way to predict the future is to invent it."*

---

![Visitors](https://api.visitorbadge.io/api/visitors?path=mizazhaider-ceh%2FStudy-Copilot&label=Visitors&countColor=%2300f3ff)

</div>
