import { CLINIC_COORDINATES } from './clinic';

export type ClinicId = 'kharghar' | 'kalyan';

export interface ScheduleRow {
  days: string;
  hours: string;
  isSundayRow?: boolean;
}

export interface ClinicConfig {
  id: ClinicId;
  name: string;
  shortLabel: string;
  roleBadge: 'Kharghar Clinic' | 'Consultation Clinic';
  isPrimary: boolean;
  coords: [number, number];
  address: string;
  phone: string;
  phoneRaw: string;
  whatsappUrl: string;
  directionsUrl: string;
  googleReviewsLabel?: string;
  googleReviewsUrl?: string;
  scheduleRows: ScheduleRow[];
}

export const CLINICS_CONFIG: Record<ClinicId, ClinicConfig> = {
  kharghar: {
    id: 'kharghar',
    name: 'Kharghar Clinic',
    shortLabel: 'Kharghar Clinic',
    roleBadge: 'Kharghar Clinic',
    isPrimary: true,
    coords: CLINIC_COORDINATES.kharghar.coords,
    address:
      "Dr. Patil's Advanced Dental Care, E/70, HDFC Lane, Sector 12, Kharghar, Panvel, Maharashtra 410210",
    phone: '+91 98208 20316',
    phoneRaw: '+919820820316',
    whatsappUrl:
      'https://wa.me/919820820316?text=Hello%20Dr.%20Tanvi%20%26%20Dr.%20Piyush%20Patil%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20your%20Main%20Clinic.',
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_COORDINATES.kharghar.lat},${CLINIC_COORDINATES.kharghar.lng}`,
    googleReviewsLabel: 'Google Reviews',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Dr.+Patil%27s+Advanced+Dental+Care+Kharghar',
    scheduleRows: [
      {
        days: 'Mon-Sat',
        hours: '10 am - 2 pm / 5:30 pm - 9:30 pm',
        isSundayRow: false,
      },
    ],
  },
  kalyan: {
    id: 'kalyan',
    name: 'Kalyan East Clinic',
    shortLabel: 'Kalyan East',
    roleBadge: 'Consultation Clinic',
    isPrimary: false,
    coords: CLINIC_COORDINATES.kalyan.coords,
    address:
      'Shop No 3, Shiv Durga Apartment, Chinchpada Road (beside Pratik Photo Studio), Kalyan East, Kalyan, Maharashtra 421306',
    phone: '+91 98208 20316',
    phoneRaw: '+919820820316',
    whatsappUrl:
      'https://wa.me/919820820316?text=Hello%20Dr.%20Tanvi%20%26%20Dr.%20Piyush%20Patil%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20your%20Kalyan%20East%20Clinic.',
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_COORDINATES.kalyan.lat},${CLINIC_COORDINATES.kalyan.lng}`,
    scheduleRows: [
      {
        days: 'Mon – Sat',
        hours: '10:00 am – 2:00 pm & 5:30 pm – 10:00 pm',
        isSundayRow: false,
      },
    ],
  },
};

export const CLINIC_LIST: ClinicConfig[] = [
  CLINICS_CONFIG.kharghar,
  CLINICS_CONFIG.kalyan,
];
