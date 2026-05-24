import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const PORT = 3000;
const app = express();

app.use(express.json());

// Resolve paths for static assets or dynamic storage
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const CONSULTATIONS_FILE = path.join(DATA_DIR, 'consultations.json');

// Default initial reviews
const DEFAULT_REVIEWS = [
  {
    id: '1',
    name: 'Eleanor Vance',
    role: 'Head of Operations or FinCharge',
    company: 'FinCharge SaaS',
    avatar: 'https://picsum.photos/seed/eleanor/100/100',
    content: 'Configuring our payments workflow stack through Vortex AI felt like sci-fi. Our customer onboarding duration collapsed from half a business day to exactly 12 seconds. Absolute game changer.',
    rating: 5,
    growth: '+ 340% Onboarding Speed',
  },
  {
    id: '2',
    name: 'Marcus Brody',
    role: 'VP Technical Engineering',
    company: 'OmniCRM Enterprise',
    avatar: 'https://picsum.photos/seed/marcus/100/100',
    content: 'The async loop runtime is astonishing. Running 15,000 recursive Gemini-powered event extractions normally crashes our Node servers, but Vortex handled it seamlessly with only 4ms latent drag.',
    rating: 5,
    growth: 'Saved $8k/mo Server Overheads',
  },
  {
    id: '3',
    name: 'Aria Sterling',
    role: 'Automation Lead, DevPulse',
    company: 'DevPulse Inc.',
    avatar: 'https://picsum.photos/seed/aria/100/100',
    content: 'As a lean developer team, automated triggers save us countless late nights. Vortex sandbox UI allows product managers to safely update prompt models without pushing Git commits.',
    rating: 5,
    growth: '38h/Week Recovered Dev Time',
  }
];

// Read reviews or write defaults if missing
function getStoredReviews() {
  try {
    if (!fs.existsSync(REVIEWS_FILE)) {
      fs.writeFileSync(REVIEWS_FILE, JSON.stringify(DEFAULT_REVIEWS, null, 2));
      return DEFAULT_REVIEWS;
    }
    const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read reviews, returning defaults', err);
    return DEFAULT_REVIEWS;
  }
}

// Lazy initialization of Gemini client to prevent load-time crash
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        aiClient = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      } catch (err) {
        console.error('Failed to initialize GoogleGenAI:', err);
      }
    }
  }
  return aiClient;
}

// ------------------------------------------------------------------
// API ENDPOINTS
// ------------------------------------------------------------------

// 1. GET /api/reviews - Get all customer review records
app.get('/api/reviews', (req, res) => {
  const reviews = getStoredReviews();
  res.json(reviews);
});

// 2. POST /api/reviews - Write assessment feedback operator review
app.post('/api/reviews', (req, res) => {
  try {
    const { name, role, company, content, rating } = req.body;
    if (!name || !content || !company) {
      return res.status(400).json({ error: 'Name, company and review content are required.' });
    }

    const reviews = getStoredReviews();
    const cleanName = String(name).trim();
    const newRev = {
      id: String(Date.now()),
      name: cleanName,
      role: String(role || 'Independent Client / Operator').trim(),
      company: String(company).trim(),
      avatar: `https://picsum.photos/seed/${encodeURIComponent(cleanName.toLowerCase())}/100/100`,
      content: String(content).trim(),
      rating: Number(rating) || 5,
      growth: '+ 100% Operations Smoothness'
    };

    reviews.unshift(newRev);
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2));
    res.status(201).json(reviews);
  } catch (e) {
    console.error('Error saving review:', e);
    res.status(500).json({ error: 'Internal server error while saving evaluation review.' });
  }
});

// 3. POST /api/consultations - Submit structured consultation lead details (Gemini integration)
app.post('/api/consultations', async (req, res) => {
  try {
    const { email, teamSize, focusArea, goal } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Valid business email handle is required.' });
    }

    const leadInfo = {
      id: String(Date.now()),
      email: String(email).trim(),
      teamSize: String(teamSize),
      focusArea: String(focusArea),
      goal: String(goal || '').trim(),
      submittedAt: new Date().toISOString(),
      proposal: ''
    };

    // If Gemini integration available, generate custom system architecture assessment proposal
    const gemini = getGeminiClient();
    if (gemini) {
      try {
        const prompt = `You are the lead AI systems architect at Vortex AI. A prospect with the following metadata requested a system consultation assessment:
- Email handle: ${leadInfo.email}
- Team / headcount size: ${leadInfo.teamSize} operators
- Core focus parameter module: ${leadInfo.focusArea}
- Core operational goal or challenge stated: ${leadInfo.goal || 'No custom goal provided.'}

Please output a concise, highly professional, technical, exciting system assessment plan. 
Use markdown bullet points. Max 2-3 brief steps. Speak with cool, technical competence. Make sure your tone is highly confident and highlights how Vortex AI automation solves their specific goals!
Do not make up fake variables or introduce tech-larping noise. Focus on architecture.`;

        const apiResponse = await gemini.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: prompt
        });

        if (apiResponse && apiResponse.text) {
          leadInfo.proposal = apiResponse.text.trim();
        }
      } catch (genError) {
        console.error('Gemini content generation failed in server consultation:', genError);
        leadInfo.proposal = `*   **Vortex Architecture Node Configured**: We have prepared a customized simulation replica for your ${leadInfo.focusArea} needs.\n*   **Scaling Provision**: Allocated dynamic isolated resources optimized for ${leadInfo.teamSize} concurrent operator threads.\n*   **Next Steps**: An automation engineer will contact you shortly to complete the connection handshake.`;
      }
    } else {
      // Fallback proposal when GEMINI_API_KEY is not available
      leadInfo.proposal = `*   **Sandbox V8 Isolate Replica Allocated**: We have successfully designed a tailored system architecture plan matching your focus area: **${leadInfo.focusArea}**.\n*   **Resource Provisioning Checklist**: We mapped optimized load queues for ${leadInfo.teamSize} team users to eliminate redundant overheads.\n*   **Next Action**: Our secure communication tunnel is open. Expect a connection handshake from our technical team soon.`;
    }

    // Append to file
    let list: any[] = [];
    if (fs.existsSync(CONSULTATIONS_FILE)) {
      try {
        list = JSON.parse(fs.readFileSync(CONSULTATIONS_FILE, 'utf-8'));
      } catch (r) {
        list = [];
      }
    }
    list.push(leadInfo);
    fs.writeFileSync(CONSULTATIONS_FILE, JSON.stringify(list, null, 2));

    res.status(201).json({
      success: true,
      data: leadInfo
    });
  } catch (err) {
    console.error('Error submitting consultation leads:', err);
    res.status(500).json({ error: 'Failed to process lead parameters.' });
  }
});

// 4. GET /api/metrics - Live telemetry stream metrics endpoint
app.get('/api/metrics', (req, res) => {
  // Generate slightly randomized operational variables to reflect dynamic real time monitoring
  const randomLatency = (4.0 + Math.random() * 1.8).toFixed(1);
  const randomCpuLoad = Math.floor(12 + Math.random() * 20);
  const queueLength = Math.floor(Math.random() * 4);
  const successPercent = (99.92 + Math.random() * 0.07).toFixed(3);

  res.json({
    latency: `${randomLatency}ms`,
    cpu: `${randomCpuLoad}%`,
    queue: queueLength,
    successRate: `${successPercent}%`,
    timestamp: new Date().toISOString()
  });
});

// 5. POST /api/workflow/execute - Sandbox simulator execution on the server
app.post('/api/workflow/execute', (req, res) => {
  const { nodes, edges } = req.body;
  if (!nodes || !Array.isArray(nodes)) {
    return res.status(400).json({ error: 'Invalid workflow nodes data' });
  }

  // Simulate server compile cycle
  const executionLogs = [
    `Initializing Vortex kernel...`,
    `Connected socket to active API cluster...`,
    `Running compliance routing handshake...`
  ];

  nodes.forEach((n: any, index: number) => {
    executionLogs.push(`[Node ${index + 1}: ${n.label}] Compiled & executed successfully.`);
  });

  executionLogs.push(`Pipeline fully executed. 0 errors detected.`);

  res.json({
    success: true,
    logs: executionLogs,
    latency: `${(2.1 + Math.random() * 3.5).toFixed(1)}ms`
  });
});

// ------------------------------------------------------------------
// BUNDLING & STATIC SERVING (VITE MIDDLEWARE IN DEV / STANDARD IN PROD)
// ------------------------------------------------------------------

async function initializeVortexServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vortex Full-Slack Server compiled and booted on http://localhost:${PORT}`);
  });
}

initializeVortexServer();
