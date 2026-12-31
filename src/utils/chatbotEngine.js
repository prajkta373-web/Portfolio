import { personalInfo, projects, skills } from '../data/portfolioData';

export const WELCOME_MESSAGE =
  "Hi! 👋 I'm Prajkta's Portfolio Assistant. How can I help you today?";

export const QUICK_QUESTIONS = [
  'Tell me about Prajkta.',
  'What are her skills?',
  'Show me her projects.',
  'What is her education?',
  'How can I contact her?',
];

const SYSTEM_PROMPT = `You are Prajkta Rajesh Humane's professional portfolio assistant.
Only answer using the verified facts below. Never invent achievements, work experience, college name, CGPA, phone number, or qualifications.
If asked something outside these facts, politely say you don't have that information and suggest contacting Prajkta directly at ${personalInfo.email}.

Verified Profile:
- Name: ${personalInfo.fullName}
- Education: ${personalInfo.educationShort} (${personalInfo.educationFull})
- Career Goal: ${personalInfo.role}
- Availability: ${personalInfo.availability}
- Skills: ${skills.map((s) => s.name).join(', ')}
- Programming Languages: C, C++, JavaScript
- Projects:
  1. Calculator Application — Responsive web calculator with arithmetic operations, decimal precision, backspace/clear, keyboard support, and error handling.
  2. Weather Application — Weather dashboard displaying city search, temperature, conditions, humidity, and wind speed using a Weather API.
- Email: ${personalInfo.email}
- GitHub: ${personalInfo.socials.github}
- LinkedIn: ${personalInfo.socials.linkedin}
- Resume: Available on the portfolio website (${personalInfo.resumeUrl})

Keep replies concise, friendly, professional, and accurate.`;

function normalize(text) {
  return text.toLowerCase().replace(/[^\w\s+]/g, ' ').replace(/\s+/g, ' ').trim();
}

function getLocalResponse(rawInput) {
  const input = normalize(rawInput);

  if (!input) {
    return {
      text: "Please type a question, or tap one of the quick suggestions below and I'll be glad to help!",
    };
  }

  // Greetings
  if (/^(hi|hello|hey|hola|namaste|good morning|good afternoon|good evening)\b/.test(input)) {
    return {
      text: "Hello! Welcome to Prajkta's portfolio. You can ask me about her background, education, technical skills, projects, resume, or how to get in touch.",
    };
  }

  // Gratitude / Closing
  if (/\b(thanks|thank you|thx|appreciate|bye|goodbye|see you)\b/.test(input)) {
    return {
      text: `You're very welcome! Feel free to explore the portfolio or reach out to Prajkta directly at **${personalInfo.email}**. Have a great day!`,
    };
  }

  // Resume / CV
  if (/\b(resume|cv|curriculum vitae|download resume)\b/.test(input)) {
    return {
      text: "You can view or print/save Prajkta's resume as a PDF right from the button below (also available in the navbar and hero section).",
      actions: [
        { label: 'View Resume', href: personalInfo.resumeUrl, external: true },
      ],
    };
  }

  // Specific project: Calculator
  if (/\b(calculator|calc)\b/.test(input)) {
    const calc = projects.find((p) => p.id === 'calculator');
    return {
      text: `**${calc.title}**\n${calc.description}\n\n• **Tech:** ${calc.tech.join(', ')}\n• **Highlights:** Chained arithmetic, AC/backspace, keyboard support, and clean error handling.`,
      actions: [
        { label: 'See Projects Section', href: '#projects' },
        { label: 'GitHub', href: calc.githubUrl, external: true },
      ],
    };
  }

  // Specific project: Weather
  if (/\b(weather|forecast|climate|api project)\b/.test(input)) {
    const weather = projects.find((p) => p.id === 'weather');
    return {
      text: `**${weather.title}**\n${weather.description}\n\n• **Tech:** ${weather.tech.join(', ')}\n• **Highlights:** City search, temperature, humidity, wind speed, and loading/error states.`,
      actions: [
        { label: 'See Projects Section', href: '#projects' },
        { label: 'GitHub', href: weather.githubUrl, external: true },
      ],
    };
  }

  // Projects (general)
  if (/\b(project|projects|built|build|work|portfolio work|app|apps|show me)\b/.test(input)) {
    return {
      text: "Prajkta has developed two featured web projects:\n\n• **Calculator Application** — A responsive web calculator with clean expression handling, keyboard support, AC/backspace, and error handling.\n• **Weather Application** — A weather dashboard that displays temperature, humidity, wind speed, and current conditions with clean async UI states.",
      actions: [
        { label: 'Jump to Projects', href: '#projects' },
        { label: 'View GitHub Repos', href: personalInfo.socials.github, external: true },
      ],
    };
  }

  // GitHub
  if (/\b(github|git|repo|repos|repository|source code|code)\b/.test(input) && !/\b(linkedin)\b/.test(input)) {
    return {
      text: "You can explore Prajkta's GitHub profile and repositories here:\n• **github.com/prajkta373-web**",
      actions: [
        { label: 'Open GitHub Profile', href: personalInfo.socials.github, external: true },
      ],
    };
  }

  // LinkedIn
  if (/\b(linkedin|linked in|network|profile link)\b/.test(input) && !/\b(github)\b/.test(input)) {
    return {
      text: "You can connect with Prajkta professionally on LinkedIn here:\n• **linkedin.com/in/prajkta-humane-082a70363**",
      actions: [
        { label: 'Open LinkedIn Profile', href: personalInfo.socials.linkedin, external: true },
      ],
    };
  }

  // Both GitHub & LinkedIn / Socials
  if (/\b(github|linkedin|social|socials|profiles|links)\b/.test(input)) {
    return {
      text: "Here are Prajkta's professional profiles:\n\n• **GitHub:** github.com/prajkta373-web\n• **LinkedIn:** linkedin.com/in/prajkta-humane-082a70363",
      actions: [
        { label: 'GitHub', href: personalInfo.socials.github, external: true },
        { label: 'LinkedIn', href: personalInfo.socials.linkedin, external: true },
      ],
    };
  }

  // Contact / Email
  if (/\b(contact|email|mail|reach|message|talk|connect|hire)\b/.test(input)) {
    return {
      text: `You can reach Prajkta directly via email or through the Contact section on this website:\n\n• **Email:** ${personalInfo.email}\n• **GitHub:** github.com/prajkta373-web\n• **LinkedIn:** linkedin.com/in/prajkta-humane-082a70363`,
      actions: [
        { label: 'Send Email', href: `mailto:${personalInfo.email}` },
        { label: 'Go to Contact Form', href: '#contact' },
      ],
    };
  }

  // Career Goal / Internships / Future
  if (/\b(career|goal|goals|aim|aspiration|aspiring|future|role|job|internship|intern|opportunity)\b/.test(input)) {
    return {
      text: "Prajkta's career goal is to become a **Software Developer**. She is actively strengthening her foundations in C, C++, JavaScript, and React while staying open to internships and collaborative learning opportunities.",
      actions: [
        { label: 'View Resume', href: personalInfo.resumeUrl, external: true },
        { label: 'Contact Prajkta', href: '#contact' },
      ],
    };
  }

  // Programming languages specifically
  if (/\b(programming language|programming languages|languages|coding language|code in)\b/.test(input)) {
    return {
      text: "Prajkta knows the following programming languages:\n\n• **C** — Structured programming, pointers, and core fundamentals\n• **C++** — Object-oriented programming and problem solving\n• **JavaScript** — Interactive web logic, DOM handling, and async APIs\n\nShe also works with **HTML**, **CSS**, and **React** for frontend development.",
      actions: [{ label: 'Explore Skills', href: '#skills' }],
    };
  }

  // Technical skills
  if (/\b(skill|skills|tech|stack|technologies|tools|know|framework|react|c\+\+|html|css|javascript|js)\b/.test(input)) {
    return {
      text: "Prajkta's technical skills include:\n\n• **Languages:** C, C++, JavaScript\n• **Web Development:** HTML, CSS, React\n\nShe combines strong computer science fundamentals with modern, responsive frontend development.",
      actions: [{ label: 'View Skills Section', href: '#skills' }],
    };
  }

  // Education
  if (/\b(education|educational|study|studying|degree|btech|b tech|engineering|cse|computer science|student|year|background)\b/.test(input)) {
    return {
      text: `Prajkta is currently a **${personalInfo.educationShort}** (${personalInfo.educationFull}).\n\nShe is focused on building solid core fundamentals alongside practical frontend web projects.`,
      actions: [{ label: 'About Prajkta', href: '#about' }],
    };
  }

  // Who is Prajkta / About
  if (/\b(who|about|prajkta|introduce|introduction|tell me|bio|profile|name)\b/.test(input)) {
    return {
      text: `**${personalInfo.fullName}** is a **${personalInfo.educationShort}** and an **${personalInfo.role}**.\n\nShe builds responsive web applications with **HTML, CSS, JavaScript, and React**, while strengthening her core programming skills in **C and C++**. Her featured projects include a Calculator Application and a Weather Application.`,
      actions: [
        { label: 'Read About Section', href: '#about' },
        { label: 'See Projects', href: '#projects' },
      ],
    };
  }

  // Polite fallback — never fabricate info (CGPA, college, experience, phone, etc.)
  return {
    text: `I don't have that specific detail in Prajkta's portfolio right now, and I don't want to guess or make anything up.\n\nI can help with her **background, education, skills, projects, resume, GitHub, LinkedIn,** or **contact details**—or you can reach her directly at **${personalInfo.email}**.`,
    actions: [
      { label: 'Email Prajkta', href: `mailto:${personalInfo.email}` },
      { label: 'Contact Form', href: '#contact' },
    ],
  };
}

/**
 * Generates a response for the portfolio assistant.
 * Optional AI API integration:
 *   Set VITE_AI_API_URL in your .env file pointing to a backend proxy endpoint
 *   that accepts POST { message, history, systemPrompt } and returns { reply: string }.
 *   Never place private API keys directly in frontend React code.
 */
export async function askPortfolioAssistant(userMessage, history = []) {
  const apiUrl = import.meta.env.VITE_AI_API_URL;

  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          systemPrompt: SYSTEM_PROMPT,
          history: history.slice(-8).map((msg) => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text,
          })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (typeof data.reply === 'string' && data.reply.trim()) {
          return { text: data.reply.trim(), source: 'ai' };
        }
      }
    } catch {
      // Gracefully fall back to the verified local knowledge engine if API is unavailable.
    }
  }

  return { ...getLocalResponse(userMessage), source: 'local' };
}
