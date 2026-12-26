import api, { USE_MOCK_DATA } from './api';

/**
 * Authentication Service — FRONTEND DEMO MODE ONLY.
 * --------------------------------------------------------------------------
 * This service does NOT connect to a real authentication server yet.
 * Local accounts are stored in browser localStorage strictly so users can
 * test registration, login, protected dashboard, and profile flows.
 *
 * Backend Integration Points (Member 2):
 *   POST /auth/register
 *   POST /auth/login
 *   POST /auth/forgot-password
 *   PUT  /auth/profile
 */

const USERS_KEY = 'ruralreach_demo_users';
const SESSION_KEY = 'ruralreach_demo_session';
const TOKEN_KEY = 'ruralreach_auth_token';

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

export function getStoredSessionUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function registerUser(payload) {
  if (!USE_MOCK_DATA) {
    const response = await api.post('/auth/register', payload);
    if (response.data?.token) {
      localStorage.setItem(TOKEN_KEY, response.data.token);
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(response.data.user));
    return response.data.user;
  }

  const users = readUsers();
  const normalizedId = payload.identifier.trim().toLowerCase();
  if (users.some((u) => u.identifier.toLowerCase() === normalizedId)) {
    const err = new Error('DUPLICATE_ACCOUNT');
    err.code = 'DUPLICATE_ACCOUNT';
    throw err;
  }

  const newUser = {
    id: `local-${Date.now()}`,
    fullName: payload.fullName.trim(),
    identifier: payload.identifier.trim(),
    password: payload.password,
    preferredLanguage: payload.preferredLanguage || 'en',
    location: payload.location.trim(),
    createdAt: new Date().toISOString(),
    isLocalDemo: true,
  };

  writeUsers([...users, newUser]);
  const safeUser = sanitizeUser(newUser);
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  return safeUser;
}

export async function loginUser({ identifier, password }) {
  if (!USE_MOCK_DATA) {
    const response = await api.post('/auth/login', { identifier, password });
    if (response.data?.token) {
      localStorage.setItem(TOKEN_KEY, response.data.token);
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(response.data.user));
    return response.data.user;
  }

  const normalizedId = identifier.trim().toLowerCase();
  const users = readUsers();
  const matched = users.find(
    (u) => u.identifier.toLowerCase() === normalizedId && u.password === password
  );

  if (matched) {
    const safeUser = sanitizeUser(matched);
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return safeUser;
  }

  // Allow built-in demo credential shortcut clearly labelled in the Login UI
  if (normalizedId === 'demo@ruralreach.local' && password === 'rural123') {
    const demoUser = {
      id: 'demo-user-01',
      fullName: 'Ramesh Kumar (Demo)',
      identifier: 'demo@ruralreach.local',
      preferredLanguage: 'en',
      location: 'Guntur, Andhra Pradesh',
      createdAt: new Date().toISOString(),
      isLocalDemo: true,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(demoUser));
    return demoUser;
  }

  const err = new Error('INVALID_CREDENTIALS');
  err.code = 'INVALID_CREDENTIALS';
  throw err;
}

export async function requestPasswordReset(identifier) {
  if (!USE_MOCK_DATA) {
    const response = await api.post('/auth/forgot-password', { identifier });
    return response.data;
  }
  return { queued: true, identifier, demo: true };
}

export async function updateProfile(userId, updates) {
  if (!USE_MOCK_DATA) {
    const response = await api.put('/auth/profile', updates);
    localStorage.setItem(SESSION_KEY, JSON.stringify(response.data.user));
    return response.data.user;
  }

  const current = getStoredSessionUser();
  const updatedUser = {
    ...current,
    fullName: updates.fullName.trim(),
    location: updates.location.trim(),
    preferredLanguage: updates.preferredLanguage,
  };

  const users = readUsers();
  const nextUsers = users.map((u) =>
    u.id === userId
      ? {
          ...u,
          fullName: updatedUser.fullName,
          location: updatedUser.location,
          preferredLanguage: updatedUser.preferredLanguage,
        }
      : u
  );
  writeUsers(nextUsers);
  localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
  return updatedUser;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

