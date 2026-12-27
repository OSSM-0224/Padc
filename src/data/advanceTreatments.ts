const alignersImg = '/images/aligners_bg_1790871925157.jpg';
const bracesImg = '/images/braces_bg_1790871940331.jpg';
const kidsImg = '/images/early_ortho_bg_1790871958478.jpg';
const digitalPlanningImg = '/images/digital_planning_1790872638506.jpg';
const iteroScannerImg = '/images/itero_scanner_1790872622068.jpg';
const smileResultImg = '/images/smile_result_1_1790872653000.jpg';

export interface AdvanceTreatment {
  id: string;
  title: string;
  slug?: string;
  description: string; // Placeholder copy (max 8 words)
  image?: string;
  alt?: string;
}

export const ADVANCE_TREATMENTS: AdvanceTreatment[] = [
  {
    id: 'root-canal',
    title: 'Root canal treatment',
    slug: 'root-canal-treatment',
    description: 'Pain-free treatment to save your natural tooth',
    image: digitalPlanningImg,
    alt: 'Digital endodontic planning and root canal treatment visualization',
  },
  {
    id: 'braces-aligners',
    title: 'Braces & aligners',
    slug: 'braces-aligners',
    description: 'Precision alignment for balanced, confident smiles',
    image: alignersImg,
    alt: 'Clear orthodontic aligners and aesthetic braces system',
  },
  {
    id: 'dental-implants',
    title: 'Dental implants',
    slug: 'dental-implants',
    description: 'Permanent tooth replacement with natural bone integration',
    image: iteroScannerImg,
    alt: 'Precision implant dentistry and digital planning scan',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & bridges',
    slug: 'crowns-bridges',
    description: 'Custom restorations restoring full bite and strength',
    image: bracesImg,
    alt: 'Restorative ceramic crowns and bridge prosthetics',
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth extraction',
    slug: 'tooth-extraction',
    description: 'Gentle removal with minimal tissue discomfort',
    // Fallback Navy 900 panel with thin teal arch line renders when image is omitted
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth whitening',
    slug: 'teeth-whitening',
    description: 'Clinical brightening for safe, luminous aesthetics',
    image: smileResultImg,
    alt: 'Professional in-office whitening aesthetic results',
  },
  {
    id: 'complete-denture',
    title: 'Complete denture',
    slug: 'complete-denture',
    description: 'Comfortable, precision-fitted full arch rehabilitation',
  },
  {
    id: 'kids-dentistry',
    title: 'Kids dentistry',
    slug: 'kids-dentistry',
    description: 'Gentle pediatric care for lifelong oral health',
    image: kidsImg,
    alt: 'Gentle pediatric dental care and preventive treatments',
  },
  {
    id: 'dental-veneers',
    title: 'Dental veneers',
    slug: 'dental-veneers',
    description: 'Ultra-thin porcelain laminates for flawless smiles',
  },
  {
    id: 'trauma-surgery',
    title: 'Trauma surgery',
    slug: 'trauma-surgery',
    description: 'Emergency treatment for dental and facial injuries',
  },
];
