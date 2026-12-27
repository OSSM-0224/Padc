const doctorBg = '/images/aligners_bg_1790871925157.jpg';
const careBg = '/images/braces_bg_1790871940331.jpg';
const clinicBg = '/images/early_ortho_bg_1790871958478.jpg';

const presenterTanvi = '/images/presenter_tanvi_1790871974308.jpg';
const presenterPiyush = '/images/presenter_piyush_1790871990954.jpg';
const presenterEarly = '/images/presenter_early_1790872008400.jpg';

export interface TrustVideo {
  id: string;
  title: string;
  description: string;
  treatmentVideo: string;
  treatmentPoster: string;
  backgroundVideo?: string;
  backgroundPoster?: string;
  presenterWebm: string;
  presenterHevc: string;
  presenterPoster: string;
  specialistName: string;
  specialistRole: string;
  points?: string[];
}

/**
 * Braces & Orthodontic Trust Video Cards Data
 * Card 1: Clear aligners (points moved to Card 2)
 * Card 2: Braces (with 4 bullet points: Metal, Ceramic, Self ligating, Lingual)
 * Card 3: Kids orthodontics
 */
export const TRUST_VIDEOS: TrustVideo[] = [
  {
    id: 'clear-aligners',
    title: 'Clear aligners',
    description: 'Nearly invisible aligners, planned digitally for a comfortable, confident smile.',
    treatmentVideo: '',
    treatmentPoster: doctorBg,
    backgroundVideo: '',
    backgroundPoster: doctorBg,
    presenterWebm: '',
    presenterHevc: '',
    presenterPoster: presenterTanvi,
    specialistName: 'Dr. Tanvi Patil',
    specialistRole: 'MDS Orthodontics',
  },
  {
    id: 'braces',
    title: 'Braces',
    description: 'Metal and ceramic braces for teens and adults, planned with precision.',
    points: [
      'Metal braces',
      'Ceramic braces',
      'Self ligating braces',
      'Lingual orthodontics',
    ],
    treatmentVideo: '',
    treatmentPoster: careBg,
    backgroundVideo: '',
    backgroundPoster: careBg,
    presenterWebm: '',
    presenterHevc: '',
    presenterPoster: presenterPiyush,
    specialistName: 'Dr. Piyush Patil',
    specialistRole: 'MDS Orthodontics',
  },
  {
    id: 'kids-orthodontics',
    title: 'Kids orthodontics',
    description: 'Guiding jaw growth and tooth eruption at the right age.',
    treatmentVideo: '',
    treatmentPoster: clinicBg,
    backgroundVideo: '',
    backgroundPoster: clinicBg,
    presenterWebm: '',
    presenterHevc: '',
    presenterPoster: presenterEarly,
    specialistName: 'Dr. Tanvi Patil',
    specialistRole: 'MDS Orthodontics',
  },
];
