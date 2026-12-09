/**
 * User Model & Authentication Schema Specification
 * Integrated Rural Health Platform (HealthWay)
 * Strictly zero unicode emojis.
 */

const bcrypt = require('bcryptjs');

const UserRoleEnum = ['patient', 'asha', 'doctor', 'admin'];

const RolePermissions = {
  asha: [
    'asha:access',
    'patient:intake',
    'patient:view',
    'surveillance:log',
    'referral:create',
    'referral:view',
    'sync:upload',
    'emergency:sos'
  ],
  doctor: [
    'doctor:access',
    'consultation:conduct',
    'prescription:issue',
    'referral:review',
    'referral:feedback',
    'diagnostics:order',
    'diagnostics:verify',
    'patient:view'
  ],
  admin: [
    'admin:access',
    'facility:manage',
    'analytics:view',
    'inventory:oversight',
    'interop:configure',
    'user:manage',
    'escalation:manage'
  ],
  patient: [
    'patient:access',
    'records:view',
    'appointment:book',
    'medicine:search',
    'emergency:sos',
    'consent:manage'
  ]
};

const RolePortals = {
  asha: [
    '/asha',
    '/asha-mode',
    '/voice',
    '/voice-input',
    '/patient/triage',
    '/patient/register',
    '/patient/intake',
    '/asha/register',
    '/consultation',
    '/emergency',
    '/sos'
  ],
  doctor: [
    '/doctor',
    '/consultation',
    '/diagnostics',
    '/diagnostic',
    '/referrals',
    '/referral',
    '/emergency',
    '/sos'
  ],
  admin: [
    '/admin',
    '/facility-dashboard',
    '/district-dashboard',
    '/facilities',
    '/medicine-stock',
    '/medicines',
    '/high-risk',
    '/interoperability',
    '/abdm',
    '/fhir',
    '/hmis',
    '/emergency',
    '/sos'
  ],
  patient: [
    '/patient',
    '/consultation',
    '/emergency',
    '/sos',
    '/referral',
    '/medicines'
  ]
};

const UserSchemaDefinition = {
  id: { type: String, required: true, unique: true, index: true },
  username: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: UserRoleEnum, required: true, index: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  village: { type: String },
  subCentre: { type: String },
  facility: { type: String },
  designation: { type: String },
  abhaId: { type: String },
  registrationNo: { type: String },
  avatar: { type: String },
  permissions: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
};

// Initial Seed Users with standard passwords
const RAW_SEED_USERS = [
  {
    id: 'user-asha-prachi',
    username: 'prachi-ashaworker',
    password: 'Asha@Prachi2026',
    role: 'asha',
    name: 'Prachi Patil',
    phone: '9822101001',
    village: 'Wagholi',
    subCentre: 'Wagholi SC',
    facility: 'PHC Wagholi',
    designation: 'Senior ASHA Field Worker',
    createdAt: '2024-01-15T08:00:00.000Z',
    avatar: 'PP'
  },
  {
    id: 'user-asha-rohit',
    username: 'rohit-ashaworker',
    password: 'Asha@Rohit2026',
    role: 'asha',
    name: 'Rohit Kamble',
    phone: '9822101002',
    village: 'Kharadi',
    subCentre: 'Kharadi SC',
    facility: 'PHC Kharadi',
    designation: 'Community Health ASHA Facilitator',
    createdAt: '2024-02-10T08:00:00.000Z',
    avatar: 'RK'
  },
  {
    id: 'user-asha-anjali',
    username: 'anjali-ashaworker',
    password: 'Asha@Anjali2026',
    role: 'asha',
    name: 'Anjali Shinde',
    phone: '9822101003',
    village: 'Lohegaon',
    subCentre: 'Lohegaon SC',
    facility: 'PHC Lohegaon',
    designation: 'ASHA Health Worker',
    createdAt: '2024-03-01T08:00:00.000Z',
    avatar: 'AS'
  },
  {
    id: 'user-asha-jaya',
    username: 'jaya-ashaworker',
    password: 'Asha@Jaya2026',
    role: 'asha',
    name: 'Jaya Deshmukh',
    phone: '9822101004',
    village: 'Vadgaon',
    subCentre: 'Vadgaon SC',
    facility: 'PHC Shirur',
    designation: 'Lead ASHA Worker - Maternal Health',
    createdAt: '2024-03-20T08:00:00.000Z',
    avatar: 'JD'
  },
  {
    id: 'user-doc-shinde',
    username: 'dr.shinde',
    password: 'Doctor@123',
    role: 'doctor',
    name: 'Dr. Anand Shinde',
    phone: '9822202001',
    registrationNo: 'HW-MED-2016-08492',
    facility: 'PHC Shirur & Telemedicine Node',
    designation: 'Chief Medical Officer & Teleconsult Specialist',
    createdAt: '2023-11-01T08:00:00.000Z',
    avatar: 'AS'
  },
  {
    id: 'user-pat-sunita',
    username: 'sunita.patil',
    password: 'Patient@123',
    role: 'patient',
    name: 'Sunita Patil',
    phone: '9822304912',
    abhaId: 'HW-24-00000001',
    village: 'Vadgaon',
    facility: 'PHC Shirur',
    designation: 'Registered Citizen Beneficiary',
    createdAt: '2024-04-12T08:00:00.000Z',
    avatar: 'SP'
  },
  {
    id: 'user-adm-dho',
    username: 'dho.pune',
    password: 'Admin@123',
    role: 'admin',
    name: 'Dr. R. K. Chavan',
    phone: '9822404001',
    facility: 'HealthWay Regional Directorate',
    designation: 'Regional Health Administrator',
    createdAt: '2023-01-01T08:00:00.000Z',
    avatar: 'RC'
  }
];

// In-Memory Database Store for Users
const usersStore = new Map();

function initializeUserStore() {
  RAW_SEED_USERS.forEach((raw) => {
    const { password, ...userFields } = raw;
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);
    const permissions = RolePermissions[raw.role] || [];

    usersStore.set(raw.username.toLowerCase(), {
      ...userFields,
      passwordHash,
      permissions
    });
  });
}

// Initialize on module load
initializeUserStore();

function findUserByUsername(username) {
  if (!username) return null;
  const normalized = username.trim().toLowerCase();
  if (normalized === 'admin.healthway') {
    return usersStore.get('dho.pune') || null;
  }
  return usersStore.get(normalized) || null;
}

function findUserById(id) {
  if (!id) return null;
  for (const user of usersStore.values()) {
    if (user.id === id) return user;
  }
  return null;
}

function getAllUsers(sanitize = true) {
  const list = Array.from(usersStore.values());
  if (sanitize) {
    return list.map(({ passwordHash, ...safe }) => safe);
  }
  return list;
}

/**
 * Verifies a plaintext password against the stored bcrypt hash.
 * Plaintext password comparison is intentionally disallowed.
 * @param {string} inputPassword
 * @param {{ passwordHash?: string }} user
 * @returns {boolean}
 */
function verifyPassword(inputPassword, user) {
  if (!inputPassword || typeof inputPassword !== 'string' || !user || !user.passwordHash) {
    return false;
  }
  try {
    return bcrypt.compareSync(inputPassword, user.passwordHash);
  } catch {
    return false;
  }
}

function createUser(userData) {
  const username = userData.username.trim().toLowerCase();
  if (usersStore.has(username)) {
    throw new Error('Username already exists');
  }

  const salt = bcrypt.genSaltSync(10);
  const passwordHash = bcrypt.hashSync(userData.password.trim(), salt);
  const permissions = RolePermissions[userData.role] || [];

  const initials = userData.name
    ? userData.name
        .split(' ')
        .filter(Boolean)
        .map((n) => n[0].toUpperCase())
        .slice(0, 2)
        .join('') || 'HW'
    : 'HW';

  const newUser = {
    id: userData.id || `user-${userData.role}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    username,
    passwordHash,
    role: userData.role,
    name: userData.name.trim(),
    phone: userData.phone ? userData.phone.trim() : '',
    email: userData.email ? userData.email.trim() : '',
    village: userData.village ? userData.village.trim() : '',
    subCentre: userData.subCentre ? userData.subCentre.trim() : '',
    facility: userData.facility ? userData.facility.trim() : '',
    designation: userData.designation ? userData.designation.trim() : '',
    abhaId: userData.abhaId ? userData.abhaId.trim() : '',
    registrationNo: userData.registrationNo ? userData.registrationNo.trim() : '',
    avatar: userData.avatar || initials,
    permissions,
    createdAt: new Date().toISOString()
  };

  usersStore.set(username, newUser);
  return newUser;
}

function canAccessPortal(role, portalPath) {
  if (typeof role !== 'string' || !role.trim() || typeof portalPath !== 'string' || !portalPath.trim()) {
    return false;
  }
  const cleanRole = role.trim();
  if (cleanRole === 'admin') return true; // Regional Health Administrator has administrative oversight
  const allowed = RolePortals[cleanRole] || [];
  const normalized = portalPath.trim().split('?')[0].replace(/\/+$/, '') || '/';
  return allowed.some((prefix) => {
    const cleanPrefix = prefix.replace(/\/+$/, '');
    return normalized === cleanPrefix || normalized.startsWith(cleanPrefix + '/');
  });
}

module.exports = {
  UserRoleEnum,
  RolePermissions,
  RolePortals,
  UserSchemaDefinition,
  RAW_SEED_USERS,
  findUserByUsername,
  findUserById,
  getAllUsers,
  verifyPassword,
  createUser,
  canAccessPortal
};
