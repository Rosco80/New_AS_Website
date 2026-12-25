// Card list for every case-studies index page (/, /my, /uk, /ms).
// Add a new case study here once and it appears on all four. Full case-study content
// lives in src/data/caseStudies.ts. Headlines and chips lead with what the client got, in
// business words. Only measured figures; unmeasured studies describe the change plainly.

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
    headline: '40% fewer no-shows across four clinic branches.',
    image: '/case-studies/yap-chan-kor/patient-guide-en.png',
    points: ['40% fewer no-shows', 'Front desk freed up', 'Ads traced to patients', 'EN / MS / ZH'],
    ms: {
      tag: 'Sistem Klinik',
      headline: '40% kurang pesakit tidak hadir di empat cawangan klinik.',
      points: ['40% kurang tidak hadir', 'Kaunter hadapan lebih lapang', 'Iklan dijejak ke pesakit', 'EN / MS / ZH'],
    },
  },
  {
    slug: 'raci-kenya',
    tag: 'Operations Platform',
    client: 'Rent A Car in Kenya (KE)',
    headline: 'Tourists book and pay online in five languages, and the whole fleet runs from one system.',
    image: '/case-studies/raci-kenya/landing-hero-mobile.png',
    points: ['Online bookings + payments', 'Card + M-Pesa', 'Invoices draft themselves', 'Daily owner reports'],
    ms: {
      tag: 'Platform Operasi',
      headline: 'Pelancong menempah dan membayar dalam talian dalam lima bahasa, dan seluruh armada diurus dari satu sistem.',
      points: ['Tempahan + bayaran dalam talian', 'Kad + M-Pesa', 'Invois dijana sendiri', 'Laporan harian pemilik'],
    },
  },
  {
    slug: 'stem-agro',
    tag: 'Farm Intelligence',
    client: 'STEM Agro',
    headline: 'Scattered farm data turned into clear pest and disease decisions.',
    image: '/case-studies/stem-agro/scout-rounds-synced.png',
    points: ['Works offline in the field', 'Pests counted automatically', 'Human check on doubtful counts', 'Clear next steps'],
    ms: {
      tag: 'Perisikan Ladang',
      headline: 'Data ladang yang berselerak dijadikan keputusan perosak dan penyakit yang jelas.',
      points: ['Berfungsi di luar talian', 'Perosak dikira automatik', 'Semakan manusia', 'Langkah seterusnya yang jelas'],
    },
  },
  {
    slug: 'genera',
    tag: 'Growth Automation',
    client: 'Genera Software (UK)',
    headline: 'Every demo request followed up on its own, from first enquiry to active trial.',
    image: '/case-studies/genera/make-intake.png',
    points: ['No missed demo requests', 'Follow-up stops at sign-up', 'Setup help per business type', 'Reasons for "not now" logged'],
    ms: {
      tag: 'Automasi Pertumbuhan',
      headline: 'Setiap permintaan demo disusuli secara automatik, dari pertanyaan pertama hingga percubaan aktif.',
      points: ['Tiada permintaan demo terlepas', 'Susulan berhenti bila mendaftar', 'Bantuan ikut jenis perniagaan', 'Sebab "belum lagi" direkod'],
    },
  },
  {
    slug: 'accounting-back-office',
    tag: 'Back-Office Automation',
    client: 'Accounting practice (IT)',
    headline: 'Two people’s worth of manual typing gone. Zero late tax reminders.',
    image: '/case-studies/accounting-back-office/f24-extraction.png',
    points: ['60% fewer manual tasks', '2 fewer people needed', '35% fewer errors', '0 late reminders'],
    ms: {
      tag: 'Automasi Pejabat Belakang',
      client: 'Firma perakaunan (IT)',
      headline: 'Kerja menaip manual dua orang dihapuskan. Sifar peringatan cukai lewat.',
      points: ['60% kurang tugas manual', '2 orang kurang diperlukan', '35% kurang ralat', '0 peringatan lewat'],
    },
  },
  {
    slug: 'compressor-diagnostics',
    tag: 'Industrial AI Diagnostics',
    client: 'Condition monitoring team (US)',
    headline: 'Valve-leak checks cut from hours to under 2 minutes per machine.',
    image: '',
    points: ['Under 2 min per machine', 'Was 2 to 4 hours', '93% of known leaks found', 'Every flag can be checked'],
    ms: {
      tag: 'Diagnostik AI Industri',
      client: 'Pasukan pemantauan keadaan (US)',
      headline: 'Pemeriksaan kebocoran injap dipendekkan daripada berjam-jam kepada bawah 2 minit setiap mesin.',
      points: ['Bawah 2 minit setiap mesin', 'Dahulu 2 hingga 4 jam', '93% kebocoran diketahui dikesan', 'Setiap amaran boleh disemak'],
    },
  },
];

/** Cards with Bahasa Malaysia copy applied where available. */
export function caseStudyCardsMs(): CaseStudyCard[] {
  return caseStudyCards.map((c) => (c.ms ? { ...c, tag: c.ms.tag, client: c.ms.client ?? c.client, headline: c.ms.headline, points: c.ms.points } : c));
}

/** Header range label, e.g. "01-06". */
export const caseStudyRange = `01-${String(caseStudyCards.length).padStart(2, '0')}`;
