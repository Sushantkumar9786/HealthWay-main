/**
 * Authoritative Emergency Helplines, Coordinates & Telemetry Data
 */
import { EmergencyStatus } from '../types/emergency';

export const RURAL_FALLBACK_COORDINATES = {
  latitude: 18.6534,
  longitude: 74.1352,
  formattedLat: '18.6534° N',
  formattedLng: '74.1352° E',
  village: 'Regional Rural Corridor, Central Sector',
  district: 'Regional Health District',
};

export const EMERGENCY_HELPLINES = [
  {
    number: '108',
    titleEn: 'Emergency Ambulance',
    desc: 'Free ALS / BLS Dispatch',
    color: '#D32F2F',
  },
  {
    number: '102',
    titleEn: 'Janani Shishu Suraksha',
    desc: 'Maternal & Neonatal Transport',
    color: '#7B1FA2',
  },
  {
    number: '104',
    titleEn: 'Health Helpline',
    desc: '24/7 Medical Advice & Tele-Triage',
    color: '#00796B',
  },
  {
    number: '1091',
    titleEn: 'Women Helpline',
    desc: 'Emergency Distress & Protection',
    color: '#ED6C02',
  },
];

export const TELEMETRY_STAGES: Array<{ stage: EmergencyStatus; labelEn: string }> = [
  { stage: 'DISPATCHED', labelEn: 'Dispatched' },
  { stage: 'EN_ROUTE', labelEn: 'En Route' },
  { stage: 'ON_SCENE', labelEn: 'On Scene' },
  { stage: 'TRANSPORTING', labelEn: 'Transporting' },
  { stage: 'ARRIVED', labelEn: 'Arrived' },
];
