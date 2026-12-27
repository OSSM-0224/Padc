import { TrustVideo } from './trustVideos';
const doctorBg = '/images/aligners_bg_1790871925157.jpg';
const careBg = '/images/braces_bg_1790871940331.jpg';
const clinicBg = '/images/early_ortho_bg_1790871958478.jpg';

const presenterTanvi = '/images/presenter_tanvi_1790871974308.jpg';
const presenterPiyush = '/images/presenter_piyush_1790871990954.jpg';

/**
 * Implant Dentistry Video Cards Data
 * Card 1: Single tooth implants
 * Card 2: Multiple teeth implants
 * Card 3: Full mouth implants
 *
 * Asset paths: /media/implants/i1, i2, i3 (treatment.mp4, treatment.jpg, presenter.webm, presenter.mov, presenter.png)
 * Uses high-res fallback posters when /media files are not yet deployed.
 */
export const IMPLANT_VIDEOS: TrustVideo[] = [
  {
    id: 'implants-single',
    title: 'Single tooth implants',
    description: 'A natural-looking replacement for one missing tooth.',
    treatmentVideo: '',
    treatmentPoster: doctorBg,
    backgroundVideo: '',
    backgroundPoster: doctorBg,
    presenterWebm: '',
    presenterHevc: '',
    presenterPoster: presenterPiyush,
    specialistName: 'Dr. Piyush Patil',
    specialistRole: 'MDS Oral & Maxillofacial',
  },
  {
    id: 'implants-multiple',
    title: 'Multiple teeth implants',
    description: 'Stable replacement for several missing teeth, planned with care.',
    treatmentVideo: '',
    treatmentPoster: careBg,
    backgroundVideo: '',
    backgroundPoster: careBg,
    presenterWebm: '',
    presenterHevc: '',
    presenterPoster: presenterPiyush,
    specialistName: 'Dr. Piyush Patil',
    specialistRole: 'MDS Oral & Maxillofacial',
  },
  {
    id: 'implants-full',
    title: 'Full mouth implants',
    description: 'A fixed, confident smile when most teeth are missing.',
    treatmentVideo: '',
    treatmentPoster: clinicBg,
    backgroundVideo: '',
    backgroundPoster: clinicBg,
    presenterWebm: '',
    presenterHevc: '',
    presenterPoster: presenterTanvi,
    specialistName: 'Dr. Tanvi Patil',
    specialistRole: 'MDS Orthodontics',
  },
];
