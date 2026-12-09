/**
 * HealthWay Authentication & User Database Service
 * HealthWay - Integrated Rural Health Platform
 * Supports live backend REST API with seamless IndexedDB / localStorage offline fallback.
 * Strictly zero unicode emojis, 100% Lucide React icons.
 */

import offlineDB, { UserRecord, SessionRecord, UserRole } from './offlineDB';

const LOCAL_STORAGE_USERS_KEY = 'hw_auth_users_cache_v1';
const LOCAL_STORAGE_SESSION_KEY = 'hw_auth_active_session_v1';
const AUTH_EVENT_NAME = 'healthway:auth-change';

function getApiBaseUrl(): string {
  const envUrl =
    (typeof window !== 'undefined' && (window as any).__HEALTHWAY_API_URL__) ||
    (import.meta as any).env?.VITE_API_URL;
  if (!envUrl) return 'http://localhost:5000/api/auth';
  const trimmed = String(envUrl).replace(/\/+$/, '');
  if (trimmed.endsWith('/api/auth')) return trimmed;
  if (trimmed.endsWith('/api')) return `${trimmed}/auth`;
  return `${trimmed}/api/auth`;
}

const API_BASE_URL = getApiBaseUrl();

function generateSalt(length: number = 16): string {
  const chars = '0123456789abcdef';
  if (typeof globalThis !== 'undefined' && globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(Math.ceil(length / 2));
    globalThis.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').slice(0, length);
  }
  let out = '';
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

/**
 * Deterministically computes a salted synchronous password hash (`$hw1$<salt>$<hex>`)
 * that works across browser HTTP/HTTPS contexts and Node.js runtimes without WebCrypto async delays.
 *
 * @param password - Raw password string.
 * @param salt - Optional salt; when omitted, a random 16-char hex salt is generated.
 * @returns Salted hash string.
 */
export function hashPasswordSync(password: string, salt?: string): string {
  const resolvedSalt = salt || generateSalt();
  const input = `${resolvedSalt}:${password}`;
  const lanes = [0x811c9dc5, 0x9e3779b1, 0x85ebca6b, 0xc2b2ae35];

  for (let round = 0; round < 3; round++) {
    for (let i = 0; i < input.length; i++) {
      const code = input.charCodeAt(i) ^ (round * 31 + i);
      for (let lane = 0; lane < lanes.length; lane++) {
        let h = lanes[lane] ^ (code + lane * 17);
        h = Math.imul(h, 0x01000193);
        h ^= h >>> 15;
        h = Math.imul(h, 0x85ebca6b);
        lanes[lane] = (h ^ (h >>> 13)) >>> 0;
      }
    }
  }

  const digest = lanes.map((v) => v.toString(16).padStart(8, '0')).join('');
  return `$hw1$${resolvedSalt}$${digest}`;
}

/**
 * Verifies a plaintext password against a stored UserRecord, checking `passwordHash`
 * first and supporting legacy cached records that only carry `password`.
 */
export function verifyPasswordSync(password: string, user: UserRecord): boolean {
  if (user.passwordHash && user.passwordHash.startsWith('$hw1$')) {
    const parts = user.passwordHash.split('$');
    if (parts.length === 4 && parts[2]) {
      return hashPasswordSync(password, parts[2]) === user.passwordHash;
    }
  }
  if (typeof user.password === 'string' && user.password.length > 0) {
    return user.password === password;
  }
  return false;
}

/**
 * Strips plaintext `password` and ensures `passwordHash` is populated before local persistence.
 */
function sanitizeUserForStorage(user: UserRecord, plainPassword?: string): UserRecord {
  const { password: legacyPlain, ...rest } = user;
  const rawSecret = plainPassword ?? legacyPlain;
  const passwordHash =
    rest.passwordHash || (rawSecret ? hashPasswordSync(rawSecret) : undefined);

  return {
    ...rest,
    ...(passwordHash ? { passwordHash } : {})
  };
}

export const DEFAULT_USERS: UserRecord[] = [
  {
    id: 'user-asha-prachi',
    username: 'prachi-ashaworker',
    passwordHash: hashPasswordSync('Asha@Prachi2026', 'hwseed01prachi01'),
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
    passwordHash: hashPasswordSync('Asha@Rohit2026', 'hwseed02rohit002'),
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
    passwordHash: hashPasswordSync('Asha@Anjali2026', 'hwseed03anjali03'),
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
    passwordHash: hashPasswordSync('Asha@Jaya2026', 'hwseed04jaya0004'),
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
    passwordHash: hashPasswordSync('Doctor@123', 'hwseed05doctor05'),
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
    passwordHash: hashPasswordSync('Patient@123', 'hwseed06sunita06'),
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
    passwordHash: hashPasswordSync('Admin@123', 'hwseed07admin007'),
    role: 'admin',
    name: 'Dr. R. K. Chavan',
    phone: '9822404001',
    facility: 'HealthWay Regional Directorate',
    designation: 'Regional Health Administrator',
    createdAt: '2023-01-01T08:00:00.000Z',
    avatar: 'RC'
  }
];

export interface SignUpData {
  username: string;
  password: string;
  name: string;
  role: UserRole;
  phone: string;
  email?: string;
  village?: string;
  subCentre?: string;
  facility?: string;
  abhaId?: string;
  registrationNo?: string;
  designation?: string;
}

export interface DemoAccount {
  username: string;
  password: string;
  name: string;
  role: UserRole;
  location: string;
  badge: string;
  designation: string;
  assignedArea?: string;
  assignedFacility?: string;
  permissions?: string[];
}

/**
 * Authentication and session management service supporting live backend REST auth
 * with salted offline IndexedDB/localStorage fallback.
 */
class AuthService {
  private isInitialized = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.initAuth();
    }
  }

  /**
   * Initialize and seed database if necessary
   */
  public async initAuth(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // 1. Ensure localStorage cache has default users
      const cachedUsers = this.getLocalStorageUsers();
      let updatedCache = [...cachedUsers];

      for (const defUser of DEFAULT_USERS) {
        if (!updatedCache.some((u) => u.username.toLowerCase() === defUser.username.toLowerCase())) {
          updatedCache.push(defUser);
        }
      }
      this.saveLocalStorageUsers(updatedCache);

      // 2. Pre-seed IndexedDB
      for (const defUser of DEFAULT_USERS) {
        const existing = await offlineDB.getUserByUsername(defUser.username);
        if (!existing) {
          await offlineDB.saveUser(defUser);
        }
      }

      this.isInitialized = true;
    } catch (err) {
      console.warn('[AuthService] IndexedDB seeding fallback to localStorage cache:', err);
      this.isInitialized = true;
    }
  }

  /**
   * Helper to get users from localStorage
   */
  private getLocalStorageUsers(): UserRecord[] {
    if (typeof window === 'undefined') return DEFAULT_USERS;
    try {
      const data = localStorage.getItem(LOCAL_STORAGE_USERS_KEY);
      if (!data) return [...DEFAULT_USERS];
      return JSON.parse(data) as UserRecord[];
    } catch {
      return [...DEFAULT_USERS];
    }
  }

  /**
   * Helper to save users in localStorage
   */
  private saveLocalStorageUsers(users: UserRecord[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(users));
    } catch (err) {
      console.warn('[AuthService] Error writing users to localStorage:', err);
    }
  }

  /**
   * Synchronous retrieval of active session from localStorage
   */
  public getActiveSessionSync(): SessionRecord | null {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
      if (!data) return null;
      return JSON.parse(data) as SessionRecord;
    } catch {
      return null;
    }
  }

  /**
   * Save session to both localStorage and IndexedDB
   */
  private async persistSession(session: SessionRecord): Promise<void> {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(session));
        window.dispatchEvent(new CustomEvent(AUTH_EVENT_NAME, { detail: session }));
      } catch (err) {
        console.warn('[AuthService] Failed to set session in localStorage:', err);
      }
    }

    try {
      await offlineDB.saveSession(session);
    } catch (err) {
      console.warn('[AuthService] Failed to persist session to IndexedDB:', err);
    }
  }

  /**
   * Login user with live backend verification and automatic IndexedDB offline fallback
   */
  public async login(
    username: string,
    password: string
  ): Promise<{ success: boolean; user?: UserRecord; session?: SessionRecord; error?: string }> {
    await this.initAuth();
    const cleanUsername = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanUsername || !cleanPassword) {
      return {
        success: false,
        error: 'Please enter both username and password'
      };
    }

    // Step 1: Attempt backend API authentication
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const res = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUsername, password: cleanPassword }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user && data.session) {
          const sanitizedUser = sanitizeUserForStorage(data.user, cleanPassword);

          // Synchronize local database with sanitized server profile (no plaintext password)
          try {
            await offlineDB.saveUser(sanitizedUser);
          } catch {
            // non-fatal
          }

          const resolvedUsername = (data.user.username || cleanUsername).toLowerCase();
          const localUsers = this.getLocalStorageUsers();
          const existingIdx = localUsers.findIndex(
            (u) =>
              (data.user.id && u.id === data.user.id) ||
              u.username.toLowerCase() === resolvedUsername
          );
          if (existingIdx >= 0) {
            localUsers[existingIdx] = sanitizedUser;
          } else {
            localUsers.push(sanitizedUser);
          }
          this.saveLocalStorageUsers(localUsers);

          await this.persistSession(data.session);

          return {
            success: true,
            user: sanitizedUser,
            session: data.session
          };
        }
      } else if (res.status === 400 || res.status === 401) {
        // Backend actively responded that credentials are invalid
        const errData = await res.json().catch(() => null);
        return {
          success: false,
          error: errData?.error || 'Invalid credentials'
        };
      }
    } catch {
      // Backend not reachable, proceeding with local offline authentication
    }

    // Step 2: Offline Fallback via IndexedDB & localStorage
    const lookupUsername = cleanUsername === 'admin.healthway' ? 'dho.pune' : cleanUsername;
    let user: UserRecord | null = null;
    try {
      user = await offlineDB.getUserByUsername(lookupUsername);
    } catch {
      // fallback to localStorage
    }

    if (!user) {
      const localUsers = this.getLocalStorageUsers();
      user = localUsers.find((u) => u.username.toLowerCase() === lookupUsername) || null;
    }

    if (!user) {
      return {
        success: false,
        error: 'User not found. Please check your username or register a new account.'
      };
    }

    // Verify password against salted hash (with legacy plaintext record support)
    if (!verifyPasswordSync(cleanPassword, user)) {
      return {
        success: false,
        error: 'Invalid password. Please verify your credentials.'
      };
    }

    // Build session record
    const session: SessionRecord = {
      id: 'ACTIVE_SESSION',
      userId: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
      token: `hw_tk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      loginTime: new Date().toISOString(),
      village: user.village,
      subCentre: user.subCentre,
      facility: user.facility,
      designation: user.designation,
      abhaId: user.abhaId
    };

    await this.persistSession(session);

    const { password: _legacyPassword, ...sanitizedUser } = user;

    return {
      success: true,
      user: sanitizedUser,
      session
    };
  }

  /**
   * Sign up a new user with live backend replication and IndexedDB persistence
   */
  public async signUp(
    data: SignUpData
  ): Promise<{ success: boolean; user?: UserRecord; session?: SessionRecord; error?: string }> {
    await this.initAuth();
    const cleanUsername = data.username.trim().toLowerCase();

    if (!cleanUsername || cleanUsername.length < 3) {
      return {
        success: false,
        error: 'Username must be at least 3 characters long.'
      };
    }

    if (!data.password || data.password.length < 6) {
      return {
        success: false,
        error: 'Password must be at least 6 characters long.'
      };
    }

    if (!data.name || data.name.trim().length < 2) {
      return {
        success: false,
        error: 'Please enter your full name.'
      };
    }

    // Step 1: Attempt backend registration
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const res = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const resData = await res.json();
        if (resData.success && resData.user && resData.session) {
          const sanitizedUser = sanitizeUserForStorage(resData.user, data.password.trim());

          try {
            await offlineDB.saveUser(sanitizedUser);
          } catch {
            // non-fatal
          }

          const currentUsers = this.getLocalStorageUsers();
          currentUsers.push(sanitizedUser);
          this.saveLocalStorageUsers(currentUsers);

          await this.persistSession(resData.session);

          return {
            success: true,
            user: sanitizedUser,
            session: resData.session
          };
        }
      } else if (res.status === 400 || res.status === 409) {
        const errData = await res.json().catch(() => null);
        return {
          success: false,
          error: errData?.error || 'Registration rejected by server.'
        };
      }
    } catch {
      // Backend not reachable, proceed with offline IndexedDB registration
    }

    // Step 2: Offline IndexedDB registration
    let existing: UserRecord | null = null;
    try {
      existing = await offlineDB.getUserByUsername(cleanUsername);
    } catch {
      // continue check in localStorage
    }

    if (!existing) {
      const localUsers = this.getLocalStorageUsers();
      existing = localUsers.find((u) => u.username.toLowerCase() === cleanUsername) || null;
    }

    if (existing) {
      return {
        success: false,
        error: 'This username is already taken. Please choose another username.'
      };
    }

    // Generate Avatar Initials
    const initials = data.name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0].toUpperCase())
      .slice(0, 2)
      .join('') || 'HW';

    // Create user record with salted password hash (no plaintext password persisted)
    const newUser: UserRecord = {
      id: `user-${data.role}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      username: cleanUsername,
      passwordHash: hashPasswordSync(data.password.trim()),
      role: data.role,
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email?.trim(),
      village: data.village?.trim(),
      subCentre: data.subCentre?.trim(),
      facility: data.facility?.trim(),
      abhaId: data.abhaId?.trim(),
      registrationNo: data.registrationNo?.trim(),
      designation: data.designation?.trim() || this.getDefaultDesignation(data.role),
      createdAt: new Date().toISOString(),
      avatar: initials
    };

    // Save to IndexedDB
    try {
      await offlineDB.saveUser(newUser);
    } catch (err: any) {
      if (err?.name === 'ConstraintError' || err?.message?.includes('ConstraintError')) {
        return {
          success: false,
          error: 'This username is already taken. Please choose another username.'
        };
      }
      console.warn('[AuthService] Error saving user to IndexedDB, saving to localStorage cache:', err);
    }

    // Update LocalStorage cache
    const currentUsers = this.getLocalStorageUsers();
    currentUsers.push(newUser);
    this.saveLocalStorageUsers(currentUsers);

    // Create session immediately
    const session: SessionRecord = {
      id: 'ACTIVE_SESSION',
      userId: newUser.id,
      username: newUser.username,
      name: newUser.name,
      role: newUser.role,
      token: `hw_tk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      loginTime: new Date().toISOString(),
      village: newUser.village,
      subCentre: newUser.subCentre,
      facility: newUser.facility,
      designation: newUser.designation,
      abhaId: newUser.abhaId
    };

    await this.persistSession(session);

    return {
      success: true,
      user: newUser,
      session
    };
  }

  /**
   * Log out active user and clear session
   */
  public async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
        window.dispatchEvent(new CustomEvent(AUTH_EVENT_NAME, { detail: null }));
      } catch (err) {
        console.warn('[AuthService] Error clearing localStorage session:', err);
      }
    }

    try {
      await offlineDB.clearSession();
    } catch (err) {
      console.warn('[AuthService] Error clearing IndexedDB session:', err);
    }
  }

  /**
   * Get current authenticated user details
   */
  public async getCurrentUser(): Promise<UserRecord | null> {
    const session = this.getActiveSessionSync();
    if (!session) return null;

    try {
      const user = await offlineDB.getUserById(session.userId);
      if (user) return user;
    } catch {
      // fallback
    }

    const localUsers = this.getLocalStorageUsers();
    return (
      localUsers.find(
        (u) => u.id === session.userId || u.username.toLowerCase() === session.username.toLowerCase()
      ) || null
    );
  }

  /**
   * Synchronous retrieval of active user from cached local storage
   */
  public getCurrentUserSync(): UserRecord | null {
    const session = this.getActiveSessionSync();
    if (!session) return null;

    const localUsers = this.getLocalStorageUsers();
    return (
      localUsers.find(
        (u) => u.id === session.userId || u.username.toLowerCase() === session.username.toLowerCase()
      ) || null
    );
  }

  /**
   * Check if a username is available in real time
   */
  public async checkUsernameAvailable(username: string): Promise<boolean> {
    const clean = username.trim().toLowerCase();
    if (!clean) return false;

    try {
      const user = await offlineDB.getUserByUsername(clean);
      if (user) return false;
    } catch {
      // fallback
    }

    const localUsers = this.getLocalStorageUsers();
    return !localUsers.some((u) => u.username.toLowerCase() === clean);
  }

  /**
   * Get all registered users from database
   */
  public async getAllUsers(): Promise<UserRecord[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/users`, { method: 'GET' });
      if (res.ok) {
        const data = await res.json();
        if (data.users && Array.isArray(data.users)) {
          return data.users;
        }
      }
    } catch {
      // offline fallback
    }

    try {
      const users = await offlineDB.getAllUsers();
      if (users && users.length > 0) return users;
    } catch {
      // fallback
    }
    return this.getLocalStorageUsers();
  }

  /**
   * Verify permissions for a specific role and portal
   */
  public verifyRolePortalAccess(role: UserRole, path: string): boolean {
    if (typeof role !== 'string' || typeof path !== 'string' || !path.trim()) return false;
    if (role === 'admin') return true;
    const cleanPath = path.split('?')[0].replace(/\/+$/, '') || '/';

    if (role === 'asha') {
      return (
        cleanPath.startsWith('/asha') ||
        cleanPath === '/asha-mode' ||
        cleanPath === '/voice' ||
        cleanPath === '/voice-input' ||
        cleanPath === '/patient/triage' ||
        cleanPath === '/patient/register' ||
        cleanPath === '/patient/intake' ||
        cleanPath === '/consultation' ||
        cleanPath === '/emergency' ||
        cleanPath === '/sos'
      );
    }
    if (role === 'doctor') {
      return (
        cleanPath.startsWith('/doctor') ||
        cleanPath === '/consultation' ||
        cleanPath.startsWith('/diagnostic') ||
        cleanPath.startsWith('/referral') ||
        cleanPath === '/emergency' ||
        cleanPath === '/sos'
      );
    }
    if (role === 'patient') {
      return (
        cleanPath.startsWith('/patient') ||
        cleanPath === '/consultation' ||
        cleanPath === '/emergency' ||
        cleanPath === '/sos' ||
        cleanPath.startsWith('/referral') ||
        cleanPath.startsWith('/medicine')
      );
    }
    return false;
  }

  /**
   * Return demo accounts list with assigned centers and active permission indicators
   */
  public getDemoAccounts(): DemoAccount[] {
    return [
      {
        username: 'prachi-ashaworker',
        password: 'Asha@Prachi2026',
        name: 'Prachi Patil',
        role: 'asha',
        location: 'Wagholi SC / PHC Wagholi',
        badge: 'ASHA · Wagholi SC',
        designation: 'Senior ASHA Field Worker',
        assignedArea: 'Wagholi SC / PHC Wagholi',
        assignedFacility: 'PHC Wagholi',
        permissions: ['Maternal ANC Care', 'Village Survey', 'Frontline Screening', 'Teleconsult Intake', 'SOS Emergency 108']
      },
      {
        username: 'rohit-ashaworker',
        password: 'Asha@Rohit2026',
        name: 'Rohit Kamble',
        role: 'asha',
        location: 'Kharadi SC / PHC Kharadi',
        badge: 'ASHA · Kharadi SC',
        designation: 'Community Health ASHA Facilitator',
        assignedArea: 'Kharadi SC / PHC Kharadi',
        assignedFacility: 'PHC Kharadi',
        permissions: ['NCD Screening', 'Community Mobilization', 'Triage Survey', 'Offline Sync Gateway', 'Patient Intake']
      },
      {
        username: 'anjali-ashaworker',
        password: 'Asha@Anjali2026',
        name: 'Anjali Shinde',
        role: 'asha',
        location: 'Lohegaon SC / PHC Lohegaon',
        badge: 'ASHA · Lohegaon SC',
        designation: 'ASHA Health Worker',
        assignedArea: 'Lohegaon SC / PHC Lohegaon',
        assignedFacility: 'PHC Lohegaon',
        permissions: ['Child Immunization', 'Malnutrition Tracking', 'High-Risk Follow-up', 'Home Visits & Vitals']
      },
      {
        username: 'jaya-ashaworker',
        password: 'Asha@Jaya2026',
        name: 'Jaya Deshmukh',
        role: 'asha',
        location: 'Vadgaon SC / PHC Shirur',
        badge: 'ASHA · Vadgaon SC',
        designation: 'Lead ASHA Worker - Maternal Health',
        assignedArea: 'Vadgaon SC / PHC Shirur',
        assignedFacility: 'PHC Shirur',
        permissions: ['High-Risk Maternal Health', 'TB DOTS Surveillance', 'Referral Escalation', 'Patient Intake']
      },
      {
        username: 'dr.shinde',
        password: 'Doctor@123',
        name: 'Dr. Anand Shinde',
        role: 'doctor',
        location: 'PHC Shirur',
        badge: 'Doctor · PHC Shirur',
        designation: 'Chief Medical Officer & Specialist',
        assignedArea: 'PHC Shirur & Telemedicine Node',
        assignedFacility: 'PHC Shirur',
        permissions: ['Clinical Teleconsultation', 'Digital Prescriptions', 'Referral Review & Feedback', 'Diagnostic Test Orders']
      },
      {
        username: 'sunita.patil',
        password: 'Patient@123',
        name: 'Sunita Patil',
        role: 'patient',
        location: 'Vadgaon',
        badge: 'Citizen · ABHA Card',
        designation: 'Registered Rural Beneficiary',
        assignedArea: 'Vadgaon / PHC Shirur',
        assignedFacility: 'PHC Shirur',
        permissions: ['ABHA Health Locker Access', 'Doctor Teleconsultations', 'Medicine Availability Check', 'SOS Emergency 108']
      },
      {
        username: 'dho.pune',
        password: 'Admin@123',
        name: 'Dr. R. K. Chavan',
        role: 'admin',
        location: 'Central Region',
        badge: 'Admin · HealthWay',
        designation: 'Regional Health Administrator',
        assignedArea: 'HealthWay Regional Directorate',
        assignedFacility: 'HealthWay Regional Directorate',
        permissions: ['All Portals Full Access', '36 Facility Command Dashboards', 'Supply Chain Oversight', 'ABDM Interoperability']
      }
    ];
  }

  private getDefaultDesignation(role: UserRole): string {
    switch (role) {
      case 'asha':
        return 'ASHA Field Worker';
      case 'doctor':
        return 'Medical Officer';
      case 'admin':
        return 'Regional Health Administrator';
      case 'patient':
      default:
        return 'Registered Citizen Beneficiary';
    }
  }
}

export const authService = new AuthService();
export default authService;
