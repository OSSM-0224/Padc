import { ADVANCE_TREATMENTS } from './advanceTreatments';

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface TreatmentStep {
  title: string;
  description: string;
}

export interface TreatmentPageContent {
  slug: string;
  treatmentId: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  specialistName: string;
  specialistRole: string;
  overview: string[];
  highlights: string[];
  process: TreatmentStep[];
  sittings: string;
  recovery: string;
  aftercare: string[];
  faqs: TreatmentFaq[];
  relatedSlugs: string[];
}

/**
 * Doctor-reviewed informational content for the priority treatment landing pages.
 * Only treatments listed here get a dedicated /treatments/[slug] route; the rest
 * remain in the homepage "Comprehensive Dental Expertise" directory.
 */
export const TREATMENT_PAGES: Record<string, TreatmentPageContent> = {
  'dental-implants': {
    slug: 'dental-implants',
    treatmentId: 'dental-implants',
    seoTitle: 'Dental Implants in Kharghar & Kalyan | Dr. Patil’s Advanced Dental Care',
    metaDescription:
      'Specialist dental implants in Kharghar & Kalyan by Dr. Piyush Patil (MDS). Digital planning, natural-looking replacement & staged EMI. Book a 3D consultation.',
    keywords: [
      'dental implants Kharghar',
      'implant dentist Navi Mumbai',
      'single tooth implant Panvel',
      'full mouth implants Kalyan',
      'Dr. Piyush Patil implantologist',
    ],
    h1: 'Dental Implants',
    lead: 'A stable, natural-looking replacement for missing teeth — planned digitally and placed by Dr. Piyush Patil (MDS) at our Kharghar and Kalyan East clinics.',
    heroImage: '/images/itero_scanner_1790872622068.jpg',
    heroAlt: 'Digital implant planning and 3D intraoral scan at Dr. Patil’s Advanced Dental Care',
    specialistName: 'Dr. Piyush Patil',
    specialistRole: 'MDS, Gold Medalist — Implantologist & Dental Surgeon',
    overview: [
      'A dental implant is a small titanium fixture placed into the jawbone to replace the root of a missing tooth. A custom-made crown is then attached to it, so the replacement tooth looks, feels and functions like a natural tooth without relying on neighbouring teeth for support.',
      'At Dr. Patil’s Advanced Dental Care, every implant plan begins with a clinical examination and digital imaging to assess bone volume, gum health and bite alignment. Whether you are missing one tooth, several teeth, or need a full-arch rehabilitation, we explain the options, timelines and staged EMI possibilities before treatment begins.',
    ],
    highlights: [
      'Preserves jawbone and helps prevent the bone shrinkage that follows tooth loss',
      'Does not require trimming adjacent healthy teeth, unlike conventional bridges',
      'Digital planning for predictable position, bite and aesthetics',
      'Options for single tooth, multiple teeth and full-mouth fixed rehabilitation',
    ],
    process: [
      {
        title: 'Consultation & digital assessment',
        description:
          'We examine your teeth and gums, review scans, discuss medical history and map out a personalised implant plan.',
      },
      {
        title: 'Implant placement',
        description:
          'The implant fixture is placed under local anaesthesia with a focus on comfort, precision and sterile technique.',
      },
      {
        title: 'Healing & osseointegration',
        description:
          'Over the healing period the implant bonds with the surrounding bone. A temporary tooth can be planned where appropriate.',
      },
      {
        title: 'Abutment & final crown',
        description:
          'Once healing is confirmed, a custom abutment and crown are fitted and the bite is refined for comfort.',
      },
      {
        title: 'Follow-up & maintenance',
        description:
          'We review healing at follow-up visits and guide you on long-term cleaning and periodic checks.',
      },
    ],
    sittings: 'Typically 2–4 main appointments, with healing time between placement and the final crown',
    recovery: 'Most patients return to routine work within a day or two; complete bone healing takes several months',
    aftercare: [
      'Keep the surgical area clean and follow the prescribed medication and hygiene instructions',
      'Avoid chewing hard foods on the temporary or newly placed tooth until cleared by the doctor',
      'Maintain regular brushing, flossing and professional reviews to protect the implant and gums',
      'Inform us about any medical conditions or medicines you are taking before implant placement',
    ],
    faqs: [
      {
        question: 'Is dental implant treatment painful?',
        answer:
          'Implant placement is carried out under local anaesthesia, so you should not feel pain during the procedure. Mild soreness afterwards is common and is usually managed with prescribed medication and simple aftercare.',
      },
      {
        question: 'How long do dental implants last?',
        answer:
          'With good oral hygiene and regular dental reviews, implants are designed to last for many years. The crown may need replacement over time due to normal wear, while the implant fixture itself is intended as a long-term foundation.',
      },
      {
        question: 'Am I a candidate for implants if I have missing teeth for years?',
        answer:
          'Many patients are, but bone volume and gum health need to be assessed first. Digital imaging at our clinic helps determine whether bone grafting or another restorative option such as a bridge or denture is more suitable.',
      },
      {
        question: 'Are EMI options available for implant treatment?',
        answer:
          'Yes. Treatment plans and staged EMI options are discussed after clinical assessment so you can choose an option that fits your treatment plan.',
      },
    ],
    relatedSlugs: ['root-canal-treatment', 'braces-aligners'],
  },

  'braces-aligners': {
    slug: 'braces-aligners',
    treatmentId: 'braces-aligners',
    seoTitle: 'Braces & Clear Aligners in Kharghar & Kalyan | Specialist Orthodontist',
    metaDescription:
      'Metal, ceramic, self-ligating & lingual braces plus clear aligners by Dr. Tanvi Patil (MDS Orthodontics) in Kharghar & Kalyan. Book your 3D smile assessment.',
    keywords: [
      'braces Kharghar',
      'clear aligners Navi Mumbai',
      'orthodontist Panvel',
      'ceramic braces Kalyan',
      'Dr. Tanvi Patil orthodontist',
    ],
    h1: 'Braces & Clear Aligners',
    lead: 'Precision orthodontics for teens and adults — from nearly invisible clear aligners to metal, ceramic, self-ligating and lingual braces, led by Dr. Tanvi Patil (MDS Orthodontics).',
    heroImage: '/images/aligners_bg_1790871925157.jpg',
    heroAlt: 'Clear orthodontic aligners and aesthetic braces system',
    specialistName: 'Dr. Tanvi Patil',
    specialistRole: 'MDS Orthodontics — Specialist Orthodontist',
    overview: [
      'Orthodontic treatment straightens misaligned teeth, corrects bite problems and improves how the teeth meet when you chew. Beyond the appearance of your smile, a well-aligned bite can make cleaning easier and reduce uneven wear on teeth.',
      'We begin with records and a digital 3D scan, then compare the right appliance options for your case and lifestyle. Clear aligners offer a removable, nearly invisible route, while braces provide continuous, controlled movement for a wide range of alignment and bite concerns. Dr. Tanvi Patil walks you through the expected sequence before you begin.',
    ],
    highlights: [
      'Clear aligners that are removable for meals and brushing',
      'Metal, ceramic, self-ligating and lingual (behind-the-teeth) braces',
      'Digital 3D scanning and planning instead of messy traditional impressions',
      'Options suited for teenagers as well as adult orthodontic patients',
    ],
    process: [
      {
        title: 'Orthodontic assessment & 3D scan',
        description:
          'We evaluate tooth alignment, jaw growth and bite, and capture digital records to plan tooth movement.',
      },
      {
        title: 'Treatment planning & option selection',
        description:
          'We discuss aligners versus the different braces options, expected duration, retention and costs.',
      },
      {
        title: 'Appliance fitting',
        description:
          'Braces are bonded or aligners are delivered, with instructions on wear, eating and oral hygiene.',
      },
      {
        title: 'Regular reviews & adjustments',
        description:
          'Periodic visits monitor progress, make adjustments and keep treatment on track.',
      },
      {
        title: 'Retention phase',
        description:
          'After active movement, retainers help hold your new smile stable over the long term.',
      },
    ],
    sittings: 'Assessment first, then periodic review visits — frequency depends on the appliance and case',
    recovery: 'Mild pressure or soreness for a few days after fitting or new aligners is common and settles',
    aftercare: [
      'Wear clear aligners for the hours recommended by your orthodontist and remove them only for eating and cleaning',
      'Brush and floss carefully around brackets and wires, and clean aligners daily',
      'Follow dietary guidance with braces to avoid damaging brackets',
      'Wear your retainers as prescribed after active treatment to prevent relapse',
    ],
    faqs: [
      {
        question: 'Am I too old for braces or clear aligners?',
        answer:
          'No. Many adults seek orthodontic treatment in their twenties, thirties and beyond. A clinical assessment determines which appliance and timeline are appropriate for your teeth, gums and bone support.',
      },
      {
        question: 'Which is better — clear aligners or braces?',
        answer:
          'Both are effective when planned correctly. Aligners are discreet and removable, while braces work continuously and can be simpler for certain complex movements. We recommend the option that fits your specific bite and daily routine.',
      },
      {
        question: 'How long does orthodontic treatment take?',
        answer:
          'Duration varies with the complexity of alignment and bite correction. After your scan and assessment, we give you an estimated timeline and review progress at each visit.',
      },
      {
        question: 'Do you treat children’s alignment issues too?',
        answer:
          'Yes. Early orthodontic assessment can guide jaw growth and tooth eruption. You can also read about our kids dentistry and early orthodontics care.',
      },
    ],
    relatedSlugs: ['kids-dentistry', 'teeth-whitening'],
  },

  'root-canal-treatment': {
    slug: 'root-canal-treatment',
    treatmentId: 'root-canal',
    seoTitle: 'Root Canal Treatment in Kharghar & Kalyan | Save Your Natural Tooth',
    metaDescription:
      'Pain-free root canal treatment by Dr. Piyush Patil (MDS) in Kharghar & Kalyan. Digital diagnosis, gentle care and restoration planning. Book an appointment today.',
    keywords: [
      'root canal treatment Kharghar',
      'painless RCT Navi Mumbai',
      'endodontist Panvel',
      'tooth infection treatment Kalyan',
      'save natural tooth Dr. Patil',
    ],
    h1: 'Root Canal Treatment',
    lead: 'Gentle, precise endodontic care to relieve infection and save your natural tooth — performed by Dr. Piyush Patil (MDS) at our Kharghar and Kalyan East clinics.',
    heroImage: '/images/digital_planning_1790872638506.jpg',
    heroAlt: 'Digital endodontic planning and root canal treatment visualization',
    specialistName: 'Dr. Piyush Patil',
    specialistRole: 'MDS, Gold Medalist — Implantologist & Dental Surgeon',
    overview: [
      'When decay or injury reaches the soft inner pulp of a tooth, it can cause pain, swelling or infection. Root canal treatment removes the affected pulp, cleans and shapes the root canals, and seals them to prevent further infection — allowing you to keep your natural tooth rather than losing it.',
      'We use digital imaging and careful diagnosis to confirm the source of discomfort before starting treatment. The procedure is performed under local anaesthesia, and most patients are surprised by how comfortable it feels compared with the pain of an untreated infection.',
    ],
    highlights: [
      'Designed to relieve pain and eliminate infection while preserving your natural tooth',
      'Local anaesthesia for comfortable treatment',
      'Digital imaging to assess root anatomy and surrounding bone',
      'Restoration planning to protect the treated tooth afterwards',
    ],
    process: [
      {
        title: 'Diagnosis & imaging',
        description:
          'We examine the tooth, take an X-ray and confirm whether root canal treatment is the right option.',
      },
      {
        title: 'Anaesthesia & access',
        description:
          'The area is numbed and a small opening is made to reach the affected pulp chamber.',
      },
      {
        title: 'Cleaning & shaping',
        description:
          'Infected tissue is removed and the root canals are cleaned, disinfected and shaped.',
      },
      {
        title: 'Sealing the canals',
        description:
          'The canals are filled and sealed to prevent reinfection.',
      },
      {
        title: 'Final restoration',
        description:
          'A filling or crown is planned to restore strength and function, depending on how much tooth structure remains.',
      },
    ],
    sittings: 'Often completed in one or two appointments depending on the tooth and infection',
    recovery: 'Mild sensitivity for a few days is normal; follow-up ensures the tooth has healed well',
    aftercare: [
      'Avoid chewing hard foods on the treated tooth until the final restoration is placed',
      'Complete any prescribed medication and attend the scheduled follow-up',
      'Maintain careful brushing and flossing around the restored tooth',
      'Contact the clinic if swelling or significant discomfort develops',
    ],
    faqs: [
      {
        question: 'Is root canal treatment painful?',
        answer:
          'The treatment itself is done under local anaesthesia and is intended to relieve the pain caused by infection. Some tenderness for a few days afterwards is usual and can be managed with simple care and medication if needed.',
      },
      {
        question: 'Do I need a crown after a root canal?',
        answer:
          'It depends on how much natural tooth structure remains and where the tooth is located. Back teeth that take heavier chewing forces often benefit from a crown; we explain the recommendation after assessing your tooth.',
      },
      {
        question: 'Can I leave a painful tooth untreated?',
        answer:
          'Delaying treatment can allow infection to spread and may lead to more complex care or tooth loss. An early assessment lets us treat the problem while the tooth is still restorable.',
      },
    ],
    relatedSlugs: ['dental-implants', 'braces-aligners'],
  },

  'teeth-whitening': {
    slug: 'teeth-whitening',
    treatmentId: 'teeth-whitening',
    seoTitle: 'Professional Teeth Whitening in Kharghar & Kalyan | Smile Brightening',
    metaDescription:
      'Clinically supervised teeth whitening in Kharghar & Kalyan at Dr. Patil’s Advanced Dental Care. Safe brightening, shade assessment and personalised aftercare. Book now.',
    keywords: [
      'teeth whitening Kharghar',
      'professional dental bleaching Navi Mumbai',
      'smile brightening Panvel',
      'in-office whitening Kalyan',
      'stained teeth treatment',
    ],
    h1: 'Teeth Whitening',
    lead: 'Clinically supervised brightening that lifts everyday stains safely — with shade assessment and personalised guidance at our Kharghar and Kalyan East clinics.',
    heroImage: '/images/smile_result_1_1790872653000.jpg',
    heroAlt: 'Professional teeth whitening aesthetic results at Dr. Patil’s Advanced Dental Care',
    specialistName: 'Dr. Tanvi Patil & Dr. Piyush Patil',
    specialistRole: 'MDS Specialists — Orthodontics & Implant Dentistry',
    overview: [
      'Coffee, tea, tobacco, certain foods and normal ageing can gradually darken the outer layer of the teeth. Professional whitening uses controlled, dentist-supervised agents to lighten staining more predictably and safely than unsupervised home remedies.',
      'Before any whitening, we examine your teeth and gums, note your current shade and discuss what level of brightness is realistic for your enamel and existing fillings or crowns. Whitening works on natural tooth structure, so restorations are factored into the plan from the start.',
    ],
    highlights: [
      'Dentist-supervised procedure with gum protection and controlled strength',
      'Shade assessment so you know what to expect before starting',
      'Targets surface and intrinsic staining of natural teeth',
      'Guidance on maintaining results and reducing new stains',
    ],
    process: [
      {
        title: 'Oral examination & shade check',
        description:
          'We check for cavities, gum issues and existing restorations, and record your baseline tooth shade.',
      },
      {
        title: 'Cleaning & preparation',
        description:
          'Surface deposits are cleaned and the gums are protected before the whitening agent is applied.',
      },
      {
        title: 'Supervised whitening',
        description:
          'Controlled whitening cycles are carried out with monitoring for comfort and even results.',
      },
      {
        title: 'Shade review & aftercare',
        description:
          'We compare the result with your baseline shade and share practical steps to help maintain it.',
      },
    ],
    sittings: 'Usually a single in-clinic session, with a review of results and aftercare',
    recovery: 'No downtime; short-lived sensitivity can occur in some patients and usually settles quickly',
    aftercare: [
      'Avoid strongly staining foods and drinks such as coffee, tea and tobacco for the period advised after whitening',
      'Use a gentle, non-abrasive toothpaste and maintain regular brushing and flossing',
      'Let the clinic know if you notice sensitivity so we can suggest suitable care',
      'Plan periodic touch-ups based on your diet and enamel response',
    ],
    faqs: [
      {
        question: 'Does teeth whitening damage enamel?',
        answer:
          'When performed under dental supervision with appropriate products and gum protection, professional whitening is designed to be safe for enamel. We assess your teeth first and avoid whitening over untreated decay or irritated gums.',
      },
      {
        question: 'Will whitening change the colour of crowns or fillings?',
        answer:
          'No. Whitening lightens natural tooth structure but does not change the shade of existing crowns, veneers or composite fillings. We discuss this during planning so the final smile looks even.',
      },
      {
        question: 'How long do whitening results last?',
        answer:
          'Results vary with diet, oral hygiene and habits such as smoking or frequent tea and coffee. Good aftercare and periodic review help extend the brightness.',
      },
    ],
    relatedSlugs: ['braces-aligners', 'dental-implants'],
  },

  'kids-dentistry': {
    slug: 'kids-dentistry',
    treatmentId: 'kids-dentistry',
    seoTitle: 'Kids Dentistry & Early Orthodontics in Kharghar & Kalyan | Dr. Tanvi Patil',
    metaDescription:
      'Gentle kids dentistry and early orthodontic guidance in Kharghar & Kalyan by Dr. Tanvi Patil (MDS Orthodontics). Checkups, habit counselling & cavity care. Book today.',
    keywords: [
      'kids dentist Kharghar',
      'pediatric dentistry Navi Mumbai',
      'early orthodontics Panvel',
      'children braces Kalyan',
      'child dental checkup',
    ],
    h1: 'Kids Dentistry & Early Orthodontics',
    lead: 'Gentle, reassuring dental care for children — from routine checkups and cavity prevention to early guidance on jaw growth and eruption, by Dr. Tanvi Patil (MDS Orthodontics).',
    heroImage: '/images/early_ortho_bg_1790871958478.jpg',
    heroAlt: 'Gentle pediatric dental care and early orthodontic assessment',
    specialistName: 'Dr. Tanvi Patil',
    specialistRole: 'MDS Orthodontics — Specialist Orthodontist',
    overview: [
      'Children’s teeth and jaws change quickly, and early visits help catch cavities, crowding, habits and eruption problems before they become harder to treat. A calm, child-friendly first experience also helps build lifelong confidence at the dentist.',
      'We offer routine checkups, cleaning, fluoride and fissure sealant guidance, treatment for cavities, and early orthodontic assessment. When we spot a developing bite or crowding issue, we explain whether simple monitoring, habit guidance or early orthodontic care is the right next step.',
    ],
    highlights: [
      'Gentle checkups, cleaning and cavity prevention tailored to age',
      'Early assessment of crowding, jaw growth and erupting teeth',
      'Guidance on habits such as thumb-sucking and mouth breathing',
      'Practical home-care tips for parents on brushing and diet',
    ],
    process: [
      {
        title: 'Friendly introduction & checkup',
        description:
          'We introduce the child to the clinic calmly, examine the teeth and gums, and check how the bite is developing.',
      },
      {
        title: 'Digital records if needed',
        description:
          'Quick imaging is taken only when clinically indicated to look at developing teeth and roots.',
      },
      {
        title: 'Prevention or treatment plan',
        description:
          'We recommend cleaning, fluoride or sealants, cavity care if present, and any early orthodontic steps.',
      },
      {
        title: 'Home guidance & regular reviews',
        description:
          'Parents receive simple brushing, diet and habit advice, with a review schedule matched to the child’s needs.',
      },
    ],
    sittings: 'Routine checkups are usually short visits; treatment plans depend on the child’s needs',
    recovery: 'Most preventive visits involve no downtime; any restorative care is explained in advance',
    aftercare: [
      'Help younger children brush twice a day with an age-appropriate amount of fluoride toothpaste',
      'Limit frequent sugary snacks and drinks, especially between meals',
      'Follow the recommended review interval even if there is no pain',
      'Share any habits, concerns or changes in eruption with the doctor at each visit',
    ],
    faqs: [
      {
        question: 'When should my child first visit a dentist?',
        answer:
          'A first checkup is commonly recommended around the time the first teeth appear or by the first birthday, and definitely once children have several primary teeth. Early visits make dentistry familiar and help prevent avoidable problems.',
      },
      {
        question: 'Does my child need braces already?',
        answer:
          'Not always. An early orthodontic assessment tells us whether teeth and jaws are developing on track, whether monitoring is enough, or whether early intervention may make later treatment simpler.',
      },
      {
        question: 'Are milk teeth worth treating if they will fall out anyway?',
        answer:
          'Yes. Healthy milk teeth hold space for permanent teeth, support speech and chewing, and infection or early loss can affect the developing bite. We choose the least invasive care appropriate for your child.',
      },
    ],
    relatedSlugs: ['braces-aligners', 'teeth-whitening'],
  },
};

export const TREATMENT_PAGE_SLUGS = Object.keys(TREATMENT_PAGES);

export function getTreatmentPage(slug: string): TreatmentPageContent | undefined {
  return TREATMENT_PAGES[slug];
}

export function getTreatmentUrl(siteUrl: string, slug: string): string {
  return TREATMENT_PAGES[slug]
    ? `${siteUrl}/treatments/${slug}`
    : `${siteUrl}/#advance-treatments`;
}

export function getTreatmentByTreatmentId(treatmentId: string) {
  return ADVANCE_TREATMENTS.find((item) => item.id === treatmentId);
}
