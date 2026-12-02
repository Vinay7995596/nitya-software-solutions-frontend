// Dynamic API endpoint configuration
// All endpoints are defined here — no hardcoding anywhere else.
// Replace baseURL and endpoints to point to your real backend.

export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL,

  endpoints: {
    auth: {
      login: '/auth/login',
      me: '/auth/me',
    },
    employees: {
      list: '/employees',
      create: '/employees',
    },
    attendance: {
      checkIn: '/attendance/check-in',
      checkOut: '/attendance/check-out',
      me: '/attendance/me',
      list: '/attendance',
    },
    holidays: {
      list: '/holidays',
      create: '/holidays',
    },
    profile: {
      me: '/profile',
    },
    leaves: {
      create: '/leaves',
      list: '/leaves',
      update: (id: string | number) => `/leaves/${id}`,
    },
  },
} as const;

// Role-based access map — used by services to decide which endpoints are reachable
export const ROLE_ACCESS: Record<string, string[]> = {
  Admin: [
    '/api/auth/login',
    '/api/auth/me',
    '/api/employees',
    '/api/attendance',
    '/api/holidays',
    '/api/leaves',
  ],
  'HR': [
    '/api/auth/login',
    '/api/auth/me',
    '/api/employees',
    '/api/attendance',
    '/api/holidays',
    '/api/leaves',
  ],
  'Employee': [
    '/api/auth/login',
    '/api/auth/me',
    '/api/attendance/check-in',
    '/api/attendance/check-out',
    '/api/attendance/me',
    '/api/leaves',
  ],
  'All': [
    '/api/auth/login',
    '/api/auth/me',
    '/api/holidays',
    '/api/leaves',
  ],
};

/**
 * Check whether a role is allowed to access a given endpoint path.
 */
export function canAccess(role: string, endpointPath: string): boolean {
  const allowed = ROLE_ACCESS[role];
  if (!allowed) return false;
  return allowed.some((e) => endpointPath.endsWith(e) || e.endsWith(endpointPath));
}
