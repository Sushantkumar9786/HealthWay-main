import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { resetBrowserStorage } from './helpers/browserMocks';
import authService, {
  DEFAULT_USERS,
  hashPasswordSync,
  verifyPasswordSync,
} from '../services/authService';

describe('authService', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    resetBrowserStorage();
    globalThis.fetch = (async () => {
      throw new Error('Offline mode simulated for test');
    }) as typeof fetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('provides 7 demo accounts covering asha, doctor, patient, and admin roles', () => {
    const accounts = authService.getDemoAccounts();
    assert.equal(accounts.length, 7);
    assert.equal(DEFAULT_USERS.length, 7);

    const roles = new Set(accounts.map((a) => a.role));
    assert.deepEqual(Array.from(roles).sort(), ['admin', 'asha', 'doctor', 'patient']);
  });

  it('enforces role-based portal permissions accurately', () => {
    assert.equal(authService.verifyRolePortalAccess('admin', '/admin/finances'), true);
    assert.equal(authService.verifyRolePortalAccess('asha', '/asha/patients'), true);
    assert.equal(authService.verifyRolePortalAccess('asha', '/patient/intake?tab=1'), true);
    assert.equal(authService.verifyRolePortalAccess('asha', '/admin/finances'), false);
    assert.equal(authService.verifyRolePortalAccess('doctor', '/referral'), true);
    assert.equal(authService.verifyRolePortalAccess('doctor', '/diagnostic'), true);
    assert.equal(authService.verifyRolePortalAccess('doctor', '/asha/mode'), false);
    assert.equal(authService.verifyRolePortalAccess('patient', '/medicine'), true);
    assert.equal(authService.verifyRolePortalAccess('patient', '/doctor/dashboard'), false);
    assert.equal(authService.verifyRolePortalAccess('asha', '   '), false);
  });

  it('authenticates default users offline, resolves admin alias, and rejects invalid credentials', async () => {
    const emptyRes = await authService.login('   ', '');
    assert.equal(emptyRes.success, false);

    const badUser = await authService.login('nonexistent.user', 'Password@123');
    assert.equal(badUser.success, false);

    const badPass = await authService.login('prachi-ashaworker', 'WrongPassword');
    assert.equal(badPass.success, false);

    const okLogin = await authService.login('prachi-ashaworker', 'Asha@Prachi2026');
    assert.equal(okLogin.success, true);
    assert.equal(okLogin.user?.role, 'asha');
    assert.equal(okLogin.session?.username, 'prachi-ashaworker');
    assert.equal(authService.getActiveSessionSync()?.userId, okLogin.user?.id);
    assert.equal(authService.getCurrentUserSync()?.username, 'prachi-ashaworker');

    await authService.logout();
    assert.equal(authService.getActiveSessionSync(), null);
    assert.equal(authService.getCurrentUserSync(), null);

    const aliasLogin = await authService.login('admin.healthway', 'Admin@123');
    assert.equal(aliasLogin.success, true);
    assert.equal(aliasLogin.user?.role, 'admin');
  });

  it('validates signUp inputs, prevents duplicates, and creates new user sessions offline', async () => {
    const shortUser = await authService.signUp({
      username: 'ab',
      password: 'Password@123',
      name: 'Test User',
      role: 'asha',
      phone: '9800000000',
    });
    assert.equal(shortUser.success, false);

    const shortPass = await authService.signUp({
      username: 'validuser',
      password: '123',
      name: 'Test User',
      role: 'asha',
      phone: '9800000000',
    });
    assert.equal(shortPass.success, false);

    const shortName = await authService.signUp({
      username: 'validuser',
      password: 'Password@123',
      name: 'A',
      role: 'asha',
      phone: '9800000000',
    });
    assert.equal(shortName.success, false);

    const dupUser = await authService.signUp({
      username: 'prachi-ashaworker',
      password: 'Password@123',
      name: 'Duplicate User',
      role: 'asha',
      phone: '9800000000',
    });
    assert.equal(dupUser.success, false);

    const uniqueUsername = `worker.test.${Date.now()}`;
    assert.equal(await authService.checkUsernameAvailable(uniqueUsername), true);

    const created = await authService.signUp({
      username: uniqueUsername,
      password: 'Password@123',
      name: 'Savita Pawar',
      role: 'asha',
      phone: '9822998877',
      village: 'Wagholi',
      facility: 'PHC Wagholi',
    });
    assert.equal(created.success, true);
    assert.equal(created.user?.avatar, 'SP');
    assert.equal(created.session?.username, uniqueUsername);
    assert.equal(await authService.checkUsernameAvailable(uniqueUsername), false);
  });

  it('persists salted passwordHash instead of plaintext password in localStorage and supports legacy verification', async () => {
    const hash = hashPasswordSync('Secret@2026', 'salttest00000001');
    assert.ok(hash.startsWith('$hw1$salttest00000001$'));
    assert.equal(verifyPasswordSync('Secret@2026', {
      id: 'u1',
      username: 'u1',
      passwordHash: hash,
      role: 'asha',
      name: 'U1',
      phone: '9800000000',
      createdAt: '2026-01-01T00:00:00.000Z',
    }), true);
    assert.equal(verifyPasswordSync('Wrong@2026', {
      id: 'u1',
      username: 'u1',
      passwordHash: hash,
      role: 'asha',
      name: 'U1',
      phone: '9800000000',
      createdAt: '2026-01-01T00:00:00.000Z',
    }), false);

    // Offline login and signup must never persist plaintext `password`
    const loginRes = await authService.login('prachi-ashaworker', 'Asha@Prachi2026');
    assert.equal(loginRes.success, true);
    assert.equal(loginRes.user?.password, undefined);
    assert.ok(loginRes.user?.passwordHash?.startsWith('$hw1$'));

    const signupUsername = `hashed.worker.${Date.now()}`;
    const signupRes = await authService.signUp({
      username: signupUsername,
      password: 'NewPassword@123',
      name: 'Neha Kulkarni',
      role: 'asha',
      phone: '9822112233',
    });
    assert.equal(signupRes.success, true);
    assert.equal(signupRes.user?.password, undefined);
    assert.ok(signupRes.user?.passwordHash?.startsWith('$hw1$'));

    const storedRaw = globalThis.localStorage.getItem('hw_auth_users_cache_v1');
    assert.ok(storedRaw);
    const storedUsers = JSON.parse(storedRaw) as Array<Record<string, unknown>>;
    for (const u of storedUsers) {
      assert.equal('password' in u, false);
      assert.equal(typeof u.passwordHash, 'string');
    }

    // Re-login with newly created user offline succeeds with right password, fails with wrong
    await authService.logout();
    const badRelogin = await authService.login(signupUsername, 'WrongPass');
    assert.equal(badRelogin.success, false);
    const okRelogin = await authService.login(signupUsername, 'NewPassword@123');
    assert.equal(okRelogin.success, true);
  });
});
