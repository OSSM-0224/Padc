const smileBefore1 = '/images/smile_before_1_1790873821019.jpg';
const smileBefore2 = '/images/smile_before_2_1790873841313.jpg';
const smileResult1 = '/images/smile_result_1_1790872653000.jpg';

export type GalleryGroup = 'braces' | 'implants';

export interface GalleryItem {
  id: string;
  group: GalleryGroup;
  category: string;
  tabLabel: string;
  title: string;
  duration: string;
  specialist: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
}

export const BRACES_CATEGORIES = [
  'All',
  'Spacing',
  'Crowding',
  'Open bite',
  'Deep bite',
  'Surgical orthodontics',
  'Paediatric orthodontics',
] as const;

export const IMPLANT_CATEGORIES = [
  'All',
  'Single tooth',
  'Multiple teeth',
  'Full arch',
  'Implant-supported denture',
] as const;

export type BracesCategory = (typeof BRACES_CATEGORIES)[number];
export type ImplantCategory = (typeof IMPLANT_CATEGORIES)[number];

/**
 * Creates clean vector SVG placeholder panels labeled "Before" and "After" in navy 900 / 950 tones
 */
export const createGalleryPlaceholder = (stage: 'Before' | 'After', categoryName: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480" fill="none">
      <rect width="640" height="480" fill="#071C33"/>
      <rect x="20" y="20" width="600" height="440" rx="6" stroke="rgba(255,255,255,0.12)" stroke-width="1.5" stroke-dasharray="6 6"/>
      <circle cx="320" cy="205" r="34" fill="#0B2A4A" stroke="#1AA3A5" stroke-width="1.5"/>
      <text x="320" y="211" fill="#1AA3A5" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" letter-spacing="0.1em" text-anchor="middle">${stage.toUpperCase()}</text>
      <text x="320" y="274" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="500" text-anchor="middle">${stage} Clinical Record</text>
      <text x="320" y="300" fill="rgba(255,255,255,0.6)" font-family="system-ui, -apple-system, sans-serif" font-size="13" text-anchor="middle">${categoryName} · Photo record pending release</text>
    </svg>`
  )}`;

/**
 * Master Clinical Gallery Data
 * Grouped into 'braces' and 'implants'
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  /* =========================================================================
     BRACES & ORTHODONTICS GALLERY ITEMS
     Mapped from existing clinic outcomes
     ========================================================================= */
  {
    id: 'braces-crowding-1',
    group: 'braces',
    category: 'Crowding',
    tabLabel: 'Adult Crowding',
    title: 'Crowding Correction',
    duration: '14 months',
    specialist: 'Dr. Tanvi Patil',
    description:
      'Non-extraction arch expansion and incisor alignment completed in fourteen months with clear aligners.',
    beforeImage: smileBefore1,
    afterImage: smileResult1,
    alt: 'Before and after adult severe crowding orthodontic correction',
    caption: '14-month non-extraction alignment outcome',
  },
  {
    id: 'braces-deepbite-1',
    group: 'braces',
    category: 'Deep bite',
    tabLabel: 'Deep Bite',
    title: 'Deep bite and canine alignment',
    duration: '15 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Overbite and high canine aligned in fifteen months using low-profile aesthetic ceramic braces.',
    beforeImage: smileBefore2,
    afterImage: smileResult1,
    alt: 'Before and after deep bite ceramic braces alignment',
    caption: '15-month aesthetic ceramic braces outcome',
  },
  {
    id: 'braces-paediatric-1',
    group: 'braces',
    category: 'Paediatric orthodontics',
    tabLabel: 'Crossbite Guidance',
    title: 'Pediatric crossbite correction',
    duration: '8 months',
    specialist: 'Dr. Tanvi Patil',
    description:
      'Anterior crossbite corrected in eight months through gentle interceptive orthodontic braces.',
    beforeImage: smileBefore1,
    afterImage: smileResult1,
    alt: 'Before and after pediatric anterior crossbite orthodontic guidance',
    caption: '8-month interceptive palatal coordination',
  },
  {
    id: 'braces-spacing-1',
    group: 'braces',
    category: 'Spacing',
    tabLabel: 'Midline Spacing',
    title: 'Dental midline and spacing closure',
    duration: '10 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Dental midline and front spacing closed in ten months with customized aligner therapy.',
    beforeImage: smileBefore2,
    afterImage: smileResult1,
    alt: 'Before and after anterior midline space closure',
    caption: '10-month diastema closure and midline harmonization',
  },

  /* Placeholder items for remaining braces categories to ensure every tab has clinical data */
  {
    id: 'braces-openbite-placeholder',
    group: 'braces',
    category: 'Open bite',
    tabLabel: 'Open Bite Correction',
    title: 'Anterior open bite closure',
    duration: '16 months',
    specialist: 'Dr. Tanvi Patil',
    description:
      'Extrusion mechanics and vertical dimension control to close anterior open bite and re-establish incisal guidance.',
    beforeImage: createGalleryPlaceholder('Before', 'Open bite'),
    afterImage: createGalleryPlaceholder('After', 'Open bite'),
    alt: 'Placeholder: Anterior open bite closure before and after',
    caption: 'Vertical dimension orthodontic correction',
    isPlaceholder: true,
  },
  {
    id: 'braces-surgical-placeholder',
    group: 'braces',
    category: 'Surgical orthodontics',
    tabLabel: 'Surgical Orthodontics',
    title: 'Combined orthodontic & orthognathic alignment',
    duration: '18 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Pre- and post-surgical arch coordination correcting skeletal discrepancy and achieving balanced facial symmetry.',
    beforeImage: createGalleryPlaceholder('Before', 'Surgical orthodontics'),
    afterImage: createGalleryPlaceholder('After', 'Surgical orthodontics'),
    alt: 'Placeholder: Surgical orthodontics combined skeletal alignment',
    caption: 'Combined surgical and orthodontic skeletal correction',
    isPlaceholder: true,
  },

  /* =========================================================================
     IMPLANT DENTISTRY GALLERY ITEMS (PLACEHOLDERS)
     Categories: Single tooth | Multiple teeth | Full arch | Implant-supported denture
     ========================================================================= */
  {
    id: 'implants-single-placeholder',
    group: 'implants',
    category: 'Single tooth',
    tabLabel: 'Single Molar Implant',
    title: 'Posterior titanium implant restoration',
    duration: '4 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Computer-guided single titanium implant placement with customized monolithic zirconia crown restoring natural bite strength.',
    beforeImage: createGalleryPlaceholder('Before', 'Single tooth implant'),
    afterImage: createGalleryPlaceholder('After', 'Single tooth implant'),
    alt: 'Placeholder: Single tooth implant before and after',
    caption: 'Single tooth titanium implant and zirconia crown',
    isPlaceholder: true,
  },
  {
    id: 'implants-multiple-placeholder',
    group: 'implants',
    category: 'Multiple teeth',
    tabLabel: 'Multiple Teeth Bridge',
    title: 'Posterior multiple teeth implant bridge',
    duration: '4.5 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Two-implant supported three-unit ceramic bridge replacing missing posterior teeth without altering adjacent natural teeth.',
    beforeImage: createGalleryPlaceholder('Before', 'Multiple teeth bridge'),
    afterImage: createGalleryPlaceholder('After', 'Multiple teeth bridge'),
    alt: 'Placeholder: Multiple teeth implant bridge before and after',
    caption: 'Fixed implant-supported bridge restoration',
    isPlaceholder: true,
  },
  {
    id: 'implants-fullarch-placeholder',
    group: 'implants',
    category: 'Full arch',
    tabLabel: 'Full Arch Hybrid',
    title: 'Full arch fixed hybrid rehabilitation',
    duration: '5 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Immediate-load guided implant rehabilitation restoring complete dental arch stability and full chewing confidence.',
    beforeImage: createGalleryPlaceholder('Before', 'Full arch rehabilitation'),
    afterImage: createGalleryPlaceholder('After', 'Full arch rehabilitation'),
    alt: 'Placeholder: Full arch implant rehabilitation before and after',
    caption: 'Full arch fixed implant prosthetics',
    isPlaceholder: true,
  },
  {
    id: 'implants-denture-placeholder',
    group: 'implants',
    category: 'Implant-supported denture',
    tabLabel: 'Implant Overdenture',
    title: 'Locator-retained overdenture stability',
    duration: '3 months',
    specialist: 'Dr. Piyush Patil',
    description:
      'Precision mandibular locator attachments providing non-slip retention for a secure, comfortable overdenture.',
    beforeImage: createGalleryPlaceholder('Before', 'Implant-supported denture'),
    afterImage: createGalleryPlaceholder('After', 'Implant-supported denture'),
    alt: 'Placeholder: Implant-supported overdenture before and after',
    caption: 'Locator-retained removable implant overdenture',
    isPlaceholder: true,
  },
];
