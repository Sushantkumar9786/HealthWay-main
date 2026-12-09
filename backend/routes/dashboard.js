/**
 * District Facility Dashboard API Routes (Express Router Spec)
 * Strictly zero unicode emojis.
 */

const express = require('express');
const router = express.Router();

// Mock initial facilities state
const facilitiesStore = [
  {
    id: 'FAC001',
    name: 'PHC Wagholi',
    type: 'PHC',
    block: 'Haveli',
    inCharge: 'Dr. Priya Sharma',
    inChargeRole: 'Medical Officer Gr. 1',
    phone: '020-27051234',
    coordinates: { lat: 18.5614, lng: 73.9838 },
    staffTotal: 12,
    staffPresent: 11,
    metrics: {
      consultationsToday: 47,
      consultationsTarget: 50,
      consultationsMonth: 1240,
      referralsSent: 8,
      referralsCompleted: 7,
      medicinesOutOfStock: 1,
      highRiskPatients: 34,
      overdueFollowUps: 3,
      deliveries: 3,
      vaccinationsToday: 12,
      tbPatientsActive: 8,
      tbCompliance: 61
    },
    performance: { score: 88, trend: '+3', lastMonth: 85 },
    alerts: [],
    lastDataSync: new Date().toISOString()
  },
  {
    id: 'FAC002',
    name: 'CHC Kharadi',
    type: 'CHC',
    block: 'Haveli',
    inCharge: 'Dr. Rahul Desai',
    inChargeRole: 'Medical Superintendent',
    phone: '020-27051111',
    coordinates: { lat: 18.5562, lng: 73.9432 },
    staffTotal: 28,
    staffPresent: 18,
    metrics: {
      consultationsToday: 85,
      consultationsTarget: 150,
      consultationsMonth: 2890,
      referralsSent: 23,
      referralsCompleted: 14,
      medicinesOutOfStock: 7,
      highRiskPatients: 89,
      overdueFollowUps: 47,
      deliveries: 8,
      vaccinationsToday: 28,
      tbPatientsActive: 19,
      tbCompliance: 56
    },
    performance: { score: 52, trend: '-8', lastMonth: 60 },
    alerts: [
      {
        id: 'alt-fac2-1',
        type: 'CRITICAL',
        category: 'medicine',
        messageEn: '7 essential medicines out of stock'
      },
      {
        id: 'alt-fac2-2',
        type: 'WARNING',
        category: 'staff',
        messageEn: 'Staff attendance below 70% (18/28 present)'
      }
    ],
    lastDataSync: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'FAC003',
    name: 'PHC Lohegaon',
    type: 'PHC',
    block: 'Haveli',
    inCharge: 'Dr. Amit Kulkarni',
    inChargeRole: 'Medical Officer Gr. 1',
    phone: '020-27051456',
    coordinates: { lat: 18.5889, lng: 73.9121 },
    staffTotal: 10,
    staffPresent: 10,
    metrics: {
      consultationsToday: 50,
      consultationsTarget: 50,
      consultationsMonth: 1380,
      referralsSent: 5,
      referralsCompleted: 5,
      medicinesOutOfStock: 0,
      highRiskPatients: 28,
      overdueFollowUps: 0,
      deliveries: 2,
      vaccinationsToday: 18,
      tbPatientsActive: 5,
      tbCompliance: 60
    },
    performance: { score: 96, trend: '+6', lastMonth: 90 },
    alerts: [],
    lastDataSync: new Date().toISOString()
  },
  {
    id: 'FAC004',
    name: 'SC Bhosari',
    type: 'SC',
    block: 'Central Block',
    inCharge: 'ANM Sunita Borde',
    inChargeRole: 'Auxiliary Nurse Midwife',
    phone: '020-27051789',
    coordinates: { lat: 18.6298, lng: 73.8567 },
    staffTotal: 3,
    staffPresent: 1,
    metrics: {
      consultationsToday: 6,
      consultationsTarget: 30,
      consultationsMonth: 234,
      referralsSent: 2,
      referralsCompleted: 1,
      medicinesOutOfStock: 9,
      highRiskPatients: 12,
      overdueFollowUps: 9,
      deliveries: 0,
      vaccinationsToday: 2,
      tbPatientsActive: 2,
      tbCompliance: 41
    },
    performance: { score: 28, trend: '-15', lastMonth: 43 },
    alerts: [
      {
        id: 'alt-fac4-1',
        type: 'CRITICAL',
        category: 'staff',
        messageEn: 'Severe Staff Deficit: Only 1/3 staff present'
      },
      {
        id: 'alt-fac4-2',
        type: 'CRITICAL',
        category: 'medicine',
        messageEn: '9 critical medicines out of stock'
      }
    ],
    lastDataSync: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'FAC005',
    name: 'Central District Hospital',
    type: 'DH',
    block: 'Central Zone',
    inCharge: 'Dr. Sunita Patel',
    inChargeRole: 'Civil Surgeon',
    phone: '020-26059999',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    staffTotal: 312,
    staffPresent: 275,
    metrics: {
      consultationsToday: 800,
      consultationsTarget: 800,
      consultationsMonth: 21480,
      referralsSent: 34,
      referralsCompleted: 31,
      medicinesOutOfStock: 6,
      highRiskPatients: 234,
      overdueFollowUps: 24,
      deliveries: 14,
      vaccinationsToday: 87,
      tbPatientsActive: 89,
      tbCompliance: 92
    },
    performance: { score: 82, trend: '+2', lastMonth: 80 },
    alerts: [
      {
        id: 'alt-fac5-1',
        type: 'INFO',
        category: 'medicine',
        messageEn: '3 specialized drugs nearing threshold buffer'
      }
    ],
    lastDataSync: new Date(Date.now() - 15 * 60 * 1000).toISOString()
  },
  {
    id: 'FAC006',
    name: 'SC Vadgaon',
    type: 'SC',
    block: 'Khed',
    inCharge: 'ANM Meena Jadhav',
    inChargeRole: 'Auxiliary Nurse Midwife',
    phone: '02135-224110',
    coordinates: { lat: 18.8156, lng: 73.8821 },
    staffTotal: 2,
    staffPresent: 2,
    metrics: {
      consultationsToday: 22,
      consultationsTarget: 25,
      consultationsMonth: 580,
      referralsSent: 3,
      referralsCompleted: 3,
      medicinesOutOfStock: 1,
      highRiskPatients: 16,
      overdueFollowUps: 1,
      deliveries: 1,
      vaccinationsToday: 9,
      tbPatientsActive: 3,
      tbCompliance: 90
    },
    performance: { score: 84, trend: '+4', lastMonth: 80 },
    alerts: [],
    lastDataSync: new Date(Date.now() - 45 * 60 * 1000).toISOString()
  },
  {
    id: 'FAC007',
    name: 'RH Khed',
    type: 'SDH',
    block: 'Khed',
    inCharge: 'Dr. Sanjay Shinde',
    inChargeRole: 'Medical Superintendent',
    phone: '02135-222340',
    coordinates: { lat: 18.8450, lng: 73.8920 },
    staffTotal: 25,
    staffPresent: 22,
    metrics: {
      consultationsToday: 94,
      consultationsTarget: 100,
      consultationsMonth: 2410,
      referralsSent: 14,
      referralsCompleted: 12,
      medicinesOutOfStock: 1,
      highRiskPatients: 46,
      overdueFollowUps: 4,
      deliveries: 6,
      vaccinationsToday: 24,
      tbPatientsActive: 12,
      tbCompliance: 88
    },
    performance: { score: 79, trend: '+1', lastMonth: 78 },
    alerts: [
      {
        id: 'alt-fac7-1',
        type: 'INFO',
        category: 'performance',
        messageEn: 'Vaccination drive target reached for current week'
      }
    ],
    lastDataSync: new Date(Date.now() - 110 * 60 * 1000).toISOString()
  }
];

// GET /api/dashboard/facilities - List all public health facilities in district
router.get('/facilities', (req, res) => {
  res.json(facilitiesStore);
});

// GET /api/dashboard/summary - High-level operational summary
router.get('/summary', (req, res) => {
  res.json({
    success: true,
    totalFacilities: facilitiesStore.length,
    facilities: facilitiesStore
  });
});

// GET /api/dashboard/district - Complete district overview
router.get('/district', (req, res) => {
  res.json({
    success: true,
    district: {
      name: 'Central Health District',
      state: 'HealthWay Network',
      population: 9429408,
      blocks: 13,
      totalFacilities: 847,
      officerInCharge: 'Dr. Bhagwan Pawar',
      officerRole: 'Regional Health Administrator'
    },
    summary: {
      totalPatients: 142847,
      consultationsToday: 3421,
      consultationsThisMonth: 89234,
      activeReferrals: 234,
      pendingReferrals: 67,
      medicinesOutOfStock: 23,
      highRiskPatients: 1847,
      overdueFollowUps: 312,
      staffPresent: 2847,
      staffTotal: 3120,
      attendanceRate: 91.3
    },
    facilities: facilitiesStore,
    trends: {
      consultations: [
        { date: '25 Nov', value: 3120, target: 3000 },
        { date: '26 Nov', value: 3456, target: 3000 },
        { date: '27 Nov', value: 2890, target: 3000 },
        { date: '28 Nov', value: 3234, target: 3000 },
        { date: '29 Nov', value: 3678, target: 3000 },
        { date: '30 Nov', value: 3421, target: 3000 }
      ],
      referrals: [65, 78, 56, 89, 72, 67],
      stockAlerts: [12, 18, 15, 22, 19, 23]
    }
  });
});

// GET /api/dashboard/facility/:id - Individual facility operational view
router.get('/facility/:id', (req, res) => {
  const facility = facilitiesStore.find((f) => f.id === req.params.id);
  if (!facility) {
    return res.status(404).json({ success: false, error: 'Facility not found' });
  }
  res.json({
    success: true,
    facility
  });
});

// POST /api/dashboard/facility/:id/action - Trigger direct intervention
router.post('/facility/:id/action', (req, res) => {
  const { actionType, notes } = req.body || {};
  if (typeof actionType !== 'string' || !actionType.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Valid non-empty actionType string is required.'
    });
  }

  const cleanActionType = actionType.trim();
  const facilityId = req.params.id;
  const actionId = `ACT-HW-${Date.now().toString(36).toUpperCase()}`;

  res.json({
    success: true,
    actionId,
    facilityId,
    actionType: cleanActionType,
    status: 'DISPATCHED',
    messageEn: `Action ${cleanActionType} successfully registered with identifier ${actionId}.`
  });
});

module.exports = router;
