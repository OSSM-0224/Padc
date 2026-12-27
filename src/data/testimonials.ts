export interface TestimonialItem {
  id: string;
  quote: string;
  patientName: string;
  patientMeta: string;
  treatment: string;
  specialist: string;
  branch: 'Kharghar Clinic' | 'Consultation Clinic';
}

export const PATIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    quote:
      'I have visited the clinic and gotten treatment done under Dr. Tanvi. She patiently consulted me for a long standing painfull tooth. She suggested various treatment options and completed the procedure extremely professionally. Must recommended !!!',
    patientName: 'Shweta Chhaya',
    patientMeta: 'Local Guide · Google Review',
    treatment: 'Tooth Pain Care',
    specialist: 'Dr. Tanvi Patil',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-2',
    quote:
      'I had visited the dr Piyush for pain in my tooth, doctor, he explained everything in detail and treated me . Dr Piyush and Dr tanvi are extremely professional and best at their job. I would definitely recommend to visit the clinic for any dental help',
    patientName: 'Soham Nevkar',
    patientMeta: 'Google Review',
    treatment: 'Tooth Pain Care',
    specialist: 'Dr. Piyush & Dr. Tanvi',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-3',
    quote:
      'I got a root canal treatment done of my wisdom tooth. I didn’t want to get it extracted. The team at the clinic was pretty great. Everything was so systematic and comforting that I didn’t even realise my treatment was completed within no time. It just took 2 vists to make me pain free. Thank you so much!',
    patientName: 'Sanjana Vachhani',
    patientMeta: 'Google Review',
    treatment: 'Root Canal Treatment',
    specialist: 'Kharghar Clinic',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-4',
    quote:
      'Been twice for treatment. One for tooth extraction and once for filling. Both times the doctor explained everything to me and suggested treatment. Very professional and easy to recommend.',
    patientName: 'Brendon Fernandes',
    patientMeta: 'Local Guide · Google Review',
    treatment: 'Extraction & Filling',
    specialist: 'Kharghar Clinic',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-5',
    quote:
      'Excellence work,very comfortable to change the braces without any pain…',
    patientName: 'Ashraf Shaikh',
    patientMeta: 'Google Review',
    treatment: 'Braces',
    specialist: 'Kharghar Clinic',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-6',
    quote:
      'Best treatment for my pain. Had severe pain and dr tanvi was very good in understanding my problem and was solved easily',
    patientName: 'Sanjana Butola',
    patientMeta: 'Google Review',
    treatment: 'Tooth Pain Care',
    specialist: 'Dr. Tanvi Patil',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-7',
    quote:
      'Best treatment done by dr.piyush Patil..really was painless and comfortable treatment',
    patientName: 'Pournima Tayde',
    patientMeta: 'Google Review',
    treatment: 'Dental Care',
    specialist: 'Dr. Piyush Patil',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-8',
    quote:
      'The whole treatment was really good and painless. One of the best dental experiences',
    patientName: 'Abs Patil',
    patientMeta: 'Google Review',
    treatment: 'Dental Care',
    specialist: 'Kharghar Clinic',
    branch: 'Kharghar Clinic',
  },
  {
    id: 'review-9',
    quote:
      'One of the best dental experience I had. The staff is very friendly and polite. Highly recommend everyone',
    patientName: 'Nasim Alam',
    patientMeta: 'Google Review',
    treatment: 'Dental Care',
    specialist: 'Kharghar Clinic',
    branch: 'Kharghar Clinic',
  },
];
