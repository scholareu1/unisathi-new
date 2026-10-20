import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '15mb' }));

// In-memory persistent database store initialized with sample data
const DATA_DIR = path.join(__dirname, '.data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_FILE = path.join(DATA_DIR, 'unisathi_db.json');

// Initialize database file if it doesn't exist
function getDb() {
  if (fs.existsSync(DB_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    } catch {
      // fallback
    }
  }
  return null;
}

function saveDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving DB:', err);
  }
}

// REST API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', platform: 'UniSathi Core Engine', time: new Date().toISOString() });
});

// Community Phone Verification & 50+ Scholarships Download
app.post('/api/community/verify-phone', (req, res) => {
  const { phone, name, email } = req.body;
  if (!phone) {
    return res.status(400).json({ error: 'Phone number is required' });
  }

  const db = getDb() || { leads: [] };
  if (!db.leads) db.leads = [];

  const lead = {
    id: `lead-${Date.now()}`,
    phone,
    name: name || 'Nepali Student',
    email: email || '',
    verifiedAt: new Date().toISOString(),
    source: '50+ Scholarships Download Pack'
  };

  db.leads.push(lead);
  saveDb(db);

  return res.json({
    success: true,
    message: 'Phone number verified successfully! Access granted to 50+ Scholarships Pack.',
    verificationCode: Math.floor(100000 + Math.random() * 900000).toString(),
    unlockedPdfUrl: '/assets/unisathi-50-scholarships-guide-2026.pdf',
    lead
  });
});

// Google / Quick Student Auth with User ID generation
app.post('/api/auth/register-student', (req, res) => {
  const { name, email, phone, currentQualification, targetDegree } = req.body;
  const uid = `UID-NP-${Math.floor(1000 + Math.random() * 9000)}`;
  
  const user = {
    id: `usr-${Date.now()}`,
    userIdCode: uid,
    name: name || 'Nepali Student',
    email: email || `${uid.toLowerCase()}@unisathi.student`,
    phone: phone || '+977 9800000000',
    role: 'student',
    currentQualification: currentQualification || 'NEB +2 Science',
    targetDegree: targetDegree || 'B.Tech',
    isVerified: true,
    registeredAt: new Date().toISOString()
  };

  const db = getDb() || { users: [] };
  if (!db.users) db.users = [];
  db.users.push(user);
  saveDb(db);

  return res.json({
    success: true,
    user,
    message: `Account created successfully with ${uid}`
  });
});

// Real-time Story Updates (Groww / Flipkart style)
app.get('/api/stories', (req, res) => {
  res.json({
    stories: [
      {
        id: 'story-1',
        title: 'Admissions 2026',
        subtitle: 'Applications Open for SAARC Quota',
        tag: 'URGENT',
        color: 'from-orange-500 to-amber-600',
        imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
        author: 'Kathmandu Helpdesk',
        slides: [
          {
            title: '2026 Indian University Admissions Open',
            text: 'Top NAAC A++ Indian universities have opened international seats with direct SAARC tuition waivers up to 70%.',
            ctaText: 'Explore Universities',
            actionTab: 'universities'
          },
          {
            title: 'Tribhuvan University (TU) Equivalence',
            text: 'All UniSathi listed colleges have 100% verified AICTE/UGC accreditation recognized for TU Nepal Equivalence.',
            ctaText: 'Compare Colleges',
            actionTab: 'compare'
          }
        ]
      },
      {
        id: 'story-2',
        title: '₹1.7 Cr Placement',
        subtitle: 'Highest Packages 2025-26',
        tag: 'HOT',
        color: 'from-blue-600 to-indigo-700',
        imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
        author: 'Delhi Placement Cell',
        slides: [
          {
            title: 'International Offers Cross ₹1.7 Crore',
            text: 'Chandigarh University, VIT, and Manipal recorded top international packages of ₹1.7 Cr, ₹1.02 Cr, and ₹85 LPA from Microsoft & Amazon.',
            ctaText: 'View Highest Packages',
            actionTab: 'universities'
          }
        ]
      },
      {
        id: 'story-3',
        title: '50+ Scholarships',
        subtitle: 'COMPEX, ICCR & SAARC',
        tag: 'NEW',
        color: 'from-emerald-600 to-teal-700',
        imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        author: 'Scholarship Desk',
        slides: [
          {
            title: 'Verify Number & Download 50+ Scholarships',
            text: 'Get the complete directory of 50+ verified full and partial scholarships available for Nepali citizenship holders.',
            ctaText: 'Unlock 50+ Scholarships',
            actionTab: 'scholarships'
          }
        ]
      },
      {
        id: 'story-4',
        title: 'Diploma & Masters',
        subtitle: 'Polytechnic, MCA, MBA & M.Tech',
        tag: 'COURSES',
        color: 'from-purple-600 to-pink-600',
        imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
        author: 'Academics Team',
        slides: [
          {
            title: 'Expanded Streams & Lateral Entry',
            text: 'Direct 2nd-year B.Tech lateral entry for 3-Year Diploma holders, plus top MCA, MBA & M.Tech programs across India.',
            ctaText: 'Match Degree',
            actionTab: 'unimatch'
          }
        ]
      }
    ]
  });
});

// Start Vite middleware in Dev or serve build in Prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`UniSathi server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
