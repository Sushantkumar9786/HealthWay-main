/**
 * Authoritative Regional District Facilities & Emergency Helplines
 */

export interface FacilityInfo {
  id: string;
  code: string;
  name: string;
  type: 'District Hospital' | 'Rural Hospital' | 'CHC' | 'PHC' | 'Sub-Centre';
  block: string;
  beds: number;
  doctorInCharge: string;
  phone: string;
}

export const DISTRICT_FACILITIES: FacilityInfo[] = [
  {
    id: 'FAC001',
    code: 'DH-CEN',
    name: 'Central District Hospital',
    type: 'District Hospital',
    block: 'Central Block',
    beds: 350,
    doctorInCharge: 'Dr. V. M. Kulkarni',
    phone: '+91 2162 234100',
  },
  {
    id: 'FAC002',
    code: 'SDH-SOU',
    name: 'Sub-District Hospital South',
    type: 'Rural Hospital',
    block: 'South Block',
    beds: 100,
    doctorInCharge: 'Dr. S. P. Patil',
    phone: '+91 2164 222150',
  },
  {
    id: 'FAC003',
    code: 'CHC-WST',
    name: 'Community Health Centre West',
    type: 'CHC',
    block: 'West Block',
    beds: 30,
    doctorInCharge: 'Dr. A. R. Deshmukh',
    phone: '+91 2167 220033',
  },
  {
    id: 'FAC004',
    code: 'CHC-EST',
    name: 'Community Health Centre East',
    type: 'CHC',
    block: 'East Block',
    beds: 30,
    doctorInCharge: 'Dr. N. G. Shinde',
    phone: '+91 2163 220144',
  },
  {
    id: 'FAC005',
    code: 'PHC-NTH',
    name: 'Primary Health Centre North',
    type: 'PHC',
    block: 'North Block',
    beds: 10,
    doctorInCharge: 'Dr. P. T. More',
    phone: '+91 2168 260233',
  },
  {
    id: 'FAC006',
    code: 'PHC-VLY',
    name: 'Primary Health Centre Valley',
    type: 'PHC',
    block: 'Valley Block',
    beds: 10,
    doctorInCharge: 'Dr. R. B. Chavan',
    phone: '+91 2160 224422',
  },
  {
    id: 'FAC007',
    code: 'SC-NTH',
    name: 'Sub-Centre North',
    type: 'Sub-Centre',
    block: 'North Block',
    beds: 2,
    doctorInCharge: 'Sister Anandi Gaikwad (ANM)',
    phone: '+91 2168 290111',
  },
];

export const FACILITY_HELPLINES = [
  { service: 'National Ambulance', number: '108', desc: 'Free ALS/BLS Emergency Transport' },
  { service: 'Janani Shishu Suraksha', number: '102', desc: 'Pregnant Women & Sick Infants Transport' },
  { service: 'Health Advice Helpline', number: '104', desc: 'Medical & Tele-triage Advice' },
  { service: 'Women Helpline', number: '1091', desc: 'Emergency Protection & Support' },
];
