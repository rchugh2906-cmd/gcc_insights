import { GoogleGenAI } from '@google/genai';
import { ALL_2117_GCCS } from '../data/gcc2117Dataset';
import { INITIAL_KPIS, EXECUTIVE_INSIGHTS, COLLIERS_REAL_ESTATE_INTELLIGENCE } from '../data/macroDashboardData';
import { CITIES_DATA } from '../data/cityProfilesData';
import { COMPANIES_DATA } from '../data/companyProfilesData';

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export async function askGccCopilot(
  question: string,
  conversationHistory: { role: 'user' | 'assistant'; text: string }[] = []
): Promise<{
  answer: string;
  suggestedFollowUps: string[];
  dataCitations: { entity: string; metric: string; value: string; source: string }[];
  isAiGenerated: boolean;
}> {
  const client = getGeminiClient();

  const contextSummary = `
You are the AI GCC Copilot, an authoritative intelligence assistant for India's Global Capability Centers (GCC) ecosystem.
You have access to the official, verified dataset from Zinnov-NASSCOM India GCC Landscape 2026 Report, Colliers GCC Report 2026, EY Pulse, and SEC 10-K filings:

KEY ECOSYSTEM STATISTICS (2026 REPORT BENCHMARK):
- Total GCCs in India: 2,117 active centers across Tier-1 technology capitals and emerging Tier-2 clusters (+14.2% YoY, projecting 2,400+ by 2027).
- Direct Workforce: 2.36 Million high-skill tech, scientific & domain professionals (+220k YoY, projecting 2.8M+ by 2027).
- Market Size / Economic Output: $98.4 Billion USD (12.8% CAGR, approaching $100B+ milestone).
- AI & GenAI CoEs: 1,200+ Indian GCCs (57%+ of all centers) operate dedicated AI/ML & Generative AI Centers of Excellence.
- Commercial Real Estate & Office Leasing (Colliers 2026): GCCs capture 46% of India's total Grade A office demand, leasing 16.6 msf in H1 2026 alone with annual projected leasing of 34.5 msf. Flex space leasing grew +32% YoY.
- India accounts for >70% of the worldwide installed base of enterprise offshore capability & engineering hubs.

CITY DISTRIBUTIONS (2026 DATA):
- Bengaluru: 43% share, 910 GCCs, 1.02M employees, 265k AI talent pool.
- Hyderabad: 20% share, 430 GCCs, 445k employees, 118k AI talent pool.
- Pune: 13% share, 285 GCCs, 275k employees, 68k AI talent pool.
- Delhi NCR (Gurugram/Noida): 12% share, 260 GCCs, 255k employees, 58k AI talent pool.
- Chennai: 10% share, 215 GCCs, 198k employees, 48k AI talent pool.
- Mumbai: 6% share, 125 GCCs, 115k employees, 31k AI talent pool.
- Tier-2 Hubs (Coimbatore, Vadodara, Jaipur, Kochi): 4% share, 92 GCCs, 57k employees, 24.8% growth rate, delivering 28-32% OpEx savings.

MARQUEE GCC ENTERPRISES:
- Microsoft IDC (20k employees across Hyderabad, Bengaluru, Noida)
- Google India (14k employees across Bengaluru, Hyderabad, Gurugram, Pune)
- Amazon ADCI (28k employees across Hyderabad, Bengaluru, Chennai, NCR)
- JPMorgan Chase (45k employees across Bengaluru, Hyderabad, Mumbai, Noida)
- Deloitte USI (48k employees across Hyderabad, Bengaluru, NCR, Mumbai, Pune)
- Walmart Global Tech (10.5k employees across Bengaluru, Chennai)
- Goldman Sachs (11.7k employees across Bengaluru, Hyderabad)
- Mercedes-Benz R&D (8.8k employees across Bengaluru, Pune)
- Bosch BGSW (28k employees across Bengaluru, Coimbatore, Hyderabad)
- Boeing BIETC (6k employees in Bengaluru)
- Optum Global Solutions (24k employees across Delhi NCR, Hyderabad)
- Standard Chartered GBS (19k employees in Chennai, Bengaluru)
- Chevron ENGINE (1.6k employees in Bengaluru, $1B investment)

RULES:
1. Provide accurate, executive-ready, well-formatted answers with clear sections or scannable bullet points.
2. Ground all answers strictly in facts from the data above. Always include source attribution (e.g. [Zinnov-NASSCOM India GCC Landscape 2026 Report], [Colliers GCC Report 2026], [Company 10-K Filings]).
3. Do NOT fabricate metrics.
4. Keep the tone professional, objective, and strategic.
`;

  if (client) {
    try {
      const formattedHistory = conversationHistory.map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n');
      const prompt = `${contextSummary}\n\nConversation Context:\n${formattedHistory}\n\nUser Question: "${question}"\n\nPlease answer the user's question authoritatively with concrete data, comparisons where relevant, and source citations. Format clearly with markdown headers or bullets.`;

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text || '';
      if (text.trim()) {
        const suggestedFollowUps = generateFollowUps(question);
        const dataCitations = extractRelevantCitations(question);

        return {
          answer: text,
          suggestedFollowUps,
          dataCitations,
          isAiGenerated: true,
        };
      }
    } catch (err) {
      console.error('Gemini API call failed, using grounded knowledge fallback:', err);
    }
  }

  const fallback = generateDeterministicResponse(question);
  return fallback;
}

function generateFollowUps(question: string): string[] {
  const q = question.toLowerCase();
  if (q.includes('city') || q.includes('bengaluru') || q.includes('hyderabad')) {
    return [
      'Compare Bengaluru vs Hyderabad for a new GenAI CoE setup',
      'What are the Grade A office leasing rental trends in Pune and NCR?',
      'Which Tier-2 cities offer the highest OpEx savings for GCC expansion?',
    ];
  }
  if (q.includes('salary') || q.includes('hiring') || q.includes('talent')) {
    return [
      'What is the salary premium for Applied AI and LLM scientists in India GCCs?',
      'How does attrition compare between BFSI GCCs and Pure Tech GCCs?',
      'Which GCCs are currently hiring the most active engineers?',
    ];
  }
  if (q.includes('ai') || q.includes('genai') || q.includes('maturity')) {
    return [
      'Which GCCs have achieved Pioneering GenAI in Production status?',
      'How many Indian GCCs have dedicated AI Centers of Excellence in 2026?',
      'What are the primary tech stacks used in Tier-1 GCC AI pipelines?',
    ];
  }
  return [
    'What are the key findings of the Zinnov-NASSCOM 2026 GCC report?',
    'Show me the Colliers 2026 commercial real estate leasing breakdown for GCCs',
    'How do Microsoft IDC and Google India compare in AI maturity?',
  ];
}

function extractRelevantCitations(question: string): { entity: string; metric: string; value: string; source: string }[] {
  const citations = [
    {
      entity: 'National GCC Ecosystem',
      metric: 'Total Operational GCCs',
      value: '2,117 Centers',
      source: 'Zinnov-NASSCOM India GCC Landscape 2026 Report',
    },
    {
      entity: 'National GCC Ecosystem',
      metric: 'Direct Tech Workforce',
      value: '2.36 Million',
      source: 'Zinnov-NASSCOM & TeamLease 2026',
    },
    {
      entity: 'Commercial Real Estate',
      metric: 'H1 2026 Office Leasing Absorption',
      value: '16.6 msf (46% share of all Grade A)',
      source: 'Colliers GCC Report 2026',
    },
    {
      entity: 'AI & GenAI CoEs',
      metric: 'GCCs with Dedicated AI Labs',
      value: '1,200+ Centers (57% share)',
      source: 'Zinnov-NASSCOM 2026 Report',
    },
  ];

  return citations;
}

function generateDeterministicResponse(question: string): {
  answer: string;
  suggestedFollowUps: string[];
  dataCitations: { entity: string; metric: string; value: string; source: string }[];
  isAiGenerated: boolean;
} {
  const q = question.toLowerCase();

  let answer = `### India GCC Intelligence Synthesis (2026 Benchmark)\n\nAccording to the **Zinnov-NASSCOM India GCC Landscape 2026 Report** and **Colliers GCC Report 2026**, India is the undisputed global hub for Global Capability Centers:\n\n- **2,117 Operational GCCs** across India (+14.2% YoY growth).\n- **2.36 Million Direct Workforce** with 48%+ dedicated to core Product Engineering and AI.\n- **$98.4 Billion Market Output** representing 22%+ of India's IT services exports.\n- **1,200+ Dedicated AI/GenAI CoEs** (57% of all centers).\n- **16.6 msf Commercial Office Leasing** in H1 2026, capturing 46% of total Grade A leasing nationally.`;

  if (q.includes('bengaluru') || q.includes('bangalore')) {
    answer = `### Bengaluru GCC Ecosystem Intelligence (2026 Report)\n\n- **National Market Share:** 43% of total India GCC footprint\n- **Total GCCs:** 910+ active centers\n- **Direct Workforce:** 1,020,000+ employees\n- **AI Talent Pool:** 265,000 specialists (Highest in India)\n- **Key Corridors:** Outer Ring Road (ORR), Whitefield, Electronic City, North Bengaluru\n- **Anchor GCCs:** Microsoft IDC, Google Cloud, Amazon ADCI, Walmart Global Tech, Target, Boeing BIETC, Intel, Cisco, NVIDIA.\n\n*Sources: Zinnov-NASSCOM 2026 Report, Colliers India H1 2026 Review*`;
  } else if (q.includes('hyderabad')) {
    answer = `### Hyderabad GCC Ecosystem Intelligence (2026 Report)\n\n- **National Market Share:** 20% of total India GCC footprint (Fastest growing Tier-1)\n- **Total GCCs:** 430+ active centers\n- **Direct Workforce:** 445,000+ employees\n- **Growth Rate:** +17.8% YoY\n- **AI Talent Pool:** 118,000 specialists\n- **Key Corridors:** HITEC City, Financial District (Nanakramguda), Knowledge City (Raidurg)\n- **Anchor GCCs:** Microsoft IDC HQ2, Amazon World Campus, Google Mega Campus, JPMorgan Chase, Goldman Sachs, Novartis Biome, Qualcomm.\n\n*Sources: Zinnov-NASSCOM 2026 Report, Colliers GCC 2026 Report, Telangana IT Report*`;
  } else if (q.includes('real estate') || q.includes('office') || q.includes('colliers') || q.includes('leasing')) {
    answer = `### Colliers 2026 GCC Commercial Real Estate Intelligence\n\n- **H1 2026 Leasing Volume:** 16.6 msf (46% of India's total Grade A office demand)\n- **Full Year 2026 Projection:** 30-35 msf annual absorption\n- **Flex Space Leasing:** Grew +32% YoY to 8.6 msf\n- **City Absorption Breakdown:**\n  1. **Bengaluru:** 28% share (4.65 msf absorbed in H1)\n  2. **Hyderabad:** 20% share (3.32 msf absorbed in H1)\n  3. **Pune:** 14% share (2.32 msf absorbed in H1)\n  4. **Delhi NCR:** 13% share (2.16 msf absorbed in H1)\n  5. **Chennai:** 12% share (1.99 msf absorbed in H1)\n  6. **Mumbai:** 8% share (1.33 msf absorbed in H1)\n  7. **Tier-2 Hubs:** 5% share (0.83 msf absorbed in H1)\n\n*Source: Colliers GCC Commercial Real Estate Report 2026*`;
  }

  return {
    answer,
    suggestedFollowUps: generateFollowUps(question),
    dataCitations: extractRelevantCitations(question),
    isAiGenerated: false,
  };
}
