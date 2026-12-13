// Card list for every case-studies index page (/, /my, /uk, /ms).
// Add a new case study here once and it appears on all four. Full case-study content
// lives in src/data/caseStudies.ts. Chips describe delivered scope, not unmeasured metrics.

export interface CaseStudyCard {
  slug: string;
  tag: string;
  client: string;
  headline: string;
  image: string;
  points: string[];
  // Bahasa Malaysia copy for /ms/case-studies. Falls back to English when missing.
  ms?: { tag: string; client?: string; headline: string; points: string[] };
}

export const caseStudyCards: CaseStudyCard[] = [
  {
    slug: 'yap-chan-kor',
    tag: 'Clinic Systems',
    client: 'Yap Chan Kor (MY)',
    headline: 'Replacing an off-the-shelf clinic SaaS with a system the clinic owns.',
    image: '/case-studies/yap-chan-kor/patient-guide-en.png',
    points: ['4 branches', 'Web + clinic app', 'EN / MS / ZH', 'e-invoicing ready'],
    ms: {
      tag: 'Sistem Klinik',
      headline: 'Menggantikan perisian klinik siap-pakai dengan sistem milik klinik sendiri.',
      points: ['4 cawangan', 'Web + apl klinik', 'EN / MS / ZH', 'Sedia e-invois'],
    },
  },
  {
    slug: 'raci-kenya',
    tag: 'Operations Platform',
    client: 'Rent A Car in Kenya (KE)',
    headline: 'A five-language booking site and the ops platform that runs the fleet.',
    image: '/case-studies/raci-kenya/landing-hero-mobile.png',
    points: ['Booking site + back office', '5 languages', 'M-Pesa + card', 'Quote to invoice'],
    ms: {
      tag: 'Platform Operasi',
      headline: 'Laman tempahan lima bahasa dan platform operasi yang menguruskan armada.',
      points: ['Laman tempahan + pejabat belakang', '5 bahasa', 'M-Pesa + kad', 'Sebut harga ke invois'],
    },
  },
  {
    slug: 'stem-agro',
    tag: 'Farm Intelligence',
    client: 'STEM Agro',
    headline: 'A farm-intelligence platform that counts pests and tells managers what to do next.',
    image: '/case-studies/stem-agro/scout-rounds-synced.png',
    points: ['Capture to recommend', 'CV + human review', 'Multi-tenant', 'M1 + M2 accepted'],
    ms: {
      tag: 'Perisikan Ladang',
      headline: 'Platform perisikan ladang yang mengira perosak dan memberitahu pengurus langkah seterusnya.',
      points: ['Tangkap hingga cadang', 'CV + semakan manusia', 'Berbilang penyewa', 'M1 + M2 diterima'],
    },
  },
  {
    slug: 'genera',
    tag: 'Growth Automation',
    client: 'Genera Software (UK)',
    headline: 'A demo-to-trial engine that follows up on its own and stops the moment someone signs up.',
    image: '/case-studies/genera/make-intake.png',
    points: ['Demo to trial', '10 Make scenarios', '15-email onboarding', 'Product-event triggers'],
    ms: {
      tag: 'Automasi Pertumbuhan',
      headline: 'Enjin demo-ke-percubaan yang membuat susulan sendiri dan berhenti sebaik pengguna mendaftar.',
      points: ['Demo ke percubaan', '10 senario Make', '15 e-mel onboarding', 'Pencetus peristiwa produk'],
    },
  },
  {
    slug: 'accounting-back-office',
    tag: 'Back-Office Automation',
    client: 'Accounting practice (IT)',
    headline: 'An accounting back office that reads the paperwork, files it, and reminds clients on time.',
    image: '/case-studies/accounting-back-office/f24-extraction.png',
    points: ['Tax-form pipeline', 'Client reminders', '2 fewer people needed', '35% fewer errors'],
    ms: {
      tag: 'Automasi Pejabat Belakang',
      client: 'Firma perakaunan (IT)',
      headline: 'Pejabat belakang perakaunan yang membaca dokumen, memfailkannya, dan mengingatkan pelanggan tepat pada masanya.',
      points: ['Saluran borang cukai', 'Peringatan pelanggan', '2 orang kurang diperlukan', '35% kurang ralat'],
    },
  },
  {
    slug: 'compressor-diagnostics',
    tag: 'Industrial AI Diagnostics',
    client: 'Condition monitoring team (US)',
    headline: 'Valve-leak diagnostics for reciprocating compressors in under two minutes instead of hours.',
    image: '',
    points: ['Windrock WRPM + XML', 'Physics-first detection', '93% on known leaks', 'Under 2 min per machine'],
    ms: {
      tag: 'Diagnostik AI Industri',
      client: 'Pasukan pemantauan keadaan (US)',
      headline: 'Diagnostik kebocoran injap untuk pemampat salingan dalam masa kurang dua minit, bukan berjam-jam.',
      points: ['Windrock WRPM + XML', 'Pengesanan berasaskan fizik', '93% pada kebocoran diketahui', 'Bawah 2 minit setiap mesin'],
    },
  },
];

/** Cards with Bahasa Malaysia copy applied where available. */
export function caseStudyCardsMs(): CaseStudyCard[] {
  return caseStudyCards.map((c) => (c.ms ? { ...c, tag: c.ms.tag, client: c.ms.client ?? c.client, headline: c.ms.headline, points: c.ms.points } : c));
}

/** Header range label, e.g. "01-06". */
export const caseStudyRange = `01-${String(caseStudyCards.length).padStart(2, '0')}`;
