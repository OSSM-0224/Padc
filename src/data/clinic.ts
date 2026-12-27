/**
 * Centralized Clinic Information, Coordinates & Timings
 * Single source of truth for clinic details and coordinates across the app
 */

/**
 * Exact clinic coordinates: [lat, lng]
 * - Main Clinic (Kharghar): lat 19.039004, lng 73.066208 (E/70, HDFC Lane, Sector 12, Kharghar)
 * - Kalyan East Clinic: lat 19.2222, lng 73.1402 (Chinchpada Road, Kalyan East)
 * Lat comes first, lng second in Leaflet ([lat, lng]).
 */
export const CLINIC_COORDINATES = {
  kharghar: {
    lat: 19.039004,
    lng: 73.066208,
    coords: [19.039004, 73.066208] as [number, number],
  },
  kalyan: {
    lat: 19.2222,
    lng: 73.1402,
    coords: [19.2222, 73.1402] as [number, number],
  },
} as const;

export type ClinicCoordsKey = keyof typeof CLINIC_COORDINATES;

export const CLINIC_INFO = {
  name: "Dr. Patil's Advanced Dental Care",
  leadDoctors: 'Dr. Tanvi & Dr. Piyush Patil',
  credentials: {
    specialty: 'MDS Orthodontics',
    honor: 'Gold Medalist',
    role: 'Implantologist',
    fullLine: 'MDS Orthodontics | Gold Medalist | Implantologist',
  },
  phone: '+91 98208 20316',
  phoneRaw: '+919820820316',
  timings: {
    display: 'Mon-Sat, 10\u00a0am\u00a0-\u00a02\u00a0pm / 5:30\u00a0pm\u00a0-\u00a09:30\u00a0pm',
    plain: 'Mon-Sat, 10 am - 2 pm / 5:30 pm - 9:30 pm',
    days: 'Mon-Sat',
    morning: '10 am - 2 pm',
    evening: '5:30 pm - 9:30 pm',
    structuredRanges: [
      { opens: '10:00', closes: '14:00' },
      { opens: '17:30', closes: '21:30' },
    ],
  },
};
