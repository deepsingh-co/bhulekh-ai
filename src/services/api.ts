import { User, LandRecord, UserRole, ApiResponse, AuditLogEntry, AnalyticsSummary } from '../types';

const TOKEN_KEY = 'bhulekh_access_token';
const REFRESH_TOKEN_KEY = 'bhulekh_refresh_token';
const USER_KEY = 'bhulekh_active_user';

// These endpoints establish or recover a session, so they must never send a
// previously stored access token. A stale token would otherwise be rejected
// by the server before the login/register/OTP handler runs.
const PUBLIC_AUTH_ENDPOINTS = new Set([
  '/api/v1/auth/login',
  '/api/v1/auth/register',
  '/api/v1/auth/refresh',
  '/api/v1/auth/forgot-password',
  '/api/v1/auth/reset-password',
  '/api/v1/auth/otp/send',
  '/api/v1/auth/otp/verify'
]);

function isPublicAuthEndpoint(endpoint: string): boolean {
  const pathname = endpoint.split('?')[0].replace(/\/+$/, '');
  return PUBLIC_AUTH_ENDPOINTS.has(pathname);
}

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function getStoredUser(): User | null {
  const data = localStorage.getItem(USER_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export function setStoredSession(token: string, refreshToken: string, user: User) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Robust fetch wrapper with automatic JWT Authorization header and token refresh
 */
export async function apiFetch<T = any>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const isPublicAuth = isPublicAuthEndpoint(endpoint);
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});

  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (token && !isPublicAuth) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    let response = await fetch(endpoint, {
      ...options,
      headers,
    });

    // A failed session refresh must never block a fresh sign-in.
    if (!isPublicAuth && response.status === 401 && getStoredRefreshToken()) {
      const refreshed = await attemptTokenRefresh();
      if (refreshed) {
        headers.set('Authorization', `Bearer ${getStoredToken()}`);
        response = await fetch(endpoint, {
          ...options,
          headers,
        });
      }
    }

    const rawBody = await response.text();
    if (!rawBody) {
      return {
        success: response.ok,
        message: response.ok
          ? 'Request completed with an empty response.'
          : `The authentication server returned an empty response (${response.status}).`
      };
    }

    try {
      return JSON.parse(rawBody) as ApiResponse<T>;
    } catch {
      const looksLikeHtml = rawBody.trimStart().startsWith('<');
      console.error(`API returned a non-JSON response [${endpoint}] (${response.status})`);
      return {
        success: false,
        message: looksLikeHtml
          ? 'The API server is not reachable at this address. Start it with "npm run dev" and open http://localhost:3000.'
          : `The server returned an invalid response (${response.status}).`,
        error: rawBody.slice(0, 200)
      };
    }
  } catch (error: any) {
    console.error(`API Fetch Error [${endpoint}]:`, error);
    return {
      success: false,
      message: error?.message || 'Network error communicating with government server',
      error: String(error)
    };
  }
}

async function attemptTokenRefresh(): Promise<boolean> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return false;

  try {
    const res = await fetch('/api/v1/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    });
    const data = await res.json();
    if (data.success && data.data?.accessToken) {
      localStorage.setItem(TOKEN_KEY, data.data.accessToken);
      if (data.data.refreshToken) {
        localStorage.setItem(REFRESH_TOKEN_KEY, data.data.refreshToken);
      }
      return true;
    }
  } catch (e) {
    console.error('Failed to refresh token:', e);
  }

  clearStoredSession();
  return false;
}

// ==========================================
// AUTHENTICATION APIS
// ==========================================

export async function loginUser(email?: string, password?: string, role?: UserRole, rememberMe = false): Promise<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>> {
  const res = await apiFetch<{ user: User; accessToken: string; refreshToken: string }>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role, rememberMe })
  });

  if (res.success && res.data) {
    setStoredSession(res.data.accessToken, res.data.refreshToken, res.data.user);
  }

  return res;
}

export interface CitizenRegistrationInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  state?: string;
  district?: string;
  taluka?: string;
}

export async function registerCitizen(
  input: CitizenRegistrationInput
): Promise<ApiResponse<{ user: User; accessToken: string; refreshToken: string }>> {
  const res = await apiFetch<{ user: User; accessToken: string; refreshToken: string }>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify(input)
  });

  if (res.success && res.data) {
    setStoredSession(res.data.accessToken, res.data.refreshToken, res.data.user);
  }

  return res;
}

export async function logoutUser(): Promise<void> {
  try {
    await apiFetch('/api/v1/auth/logout', { method: 'POST' });
  } catch (e) {
    console.error('Logout error:', e);
  } finally {
    clearStoredSession();
  }
}

export async function getActiveProfile(): Promise<ApiResponse<{ user: User }>> {
  return apiFetch<{ user: User }>('/api/v1/auth/me');
}

export async function requestPasswordReset(email: string): Promise<ApiResponse<{ resetToken: string }>> {
  return apiFetch('/api/v1/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email })
  });
}

// ==========================================
// LAND RECORDS APIS
// ==========================================

export interface RecordQueryParams {
  state?: string;
  district?: string;
  village?: string;
  status?: string;
  search?: string;
  role?: string;
  confidenceTier?: string;
  riskLevel?: string;
  page?: number;
  limit?: number;
}

export async function getLandRecords(params: RecordQueryParams = {}): Promise<ApiResponse<LandRecord[]>> {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  }
  const queryString = searchParams.toString();
  return apiFetch<LandRecord[]>(`/api/v1/records${queryString ? `?${queryString}` : ''}`);
}

export async function getLandRecordById(id: string): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${id}`);
}

export interface UploadRecordPayload {
  surveyNumber: string;
  village: string;
  taluka: string;
  district: string;
  state?: string;
  ownerName?: string;
  fatherName?: string;
  khataNumber?: string;
  mutationNumber?: string;
  area?: string;
  areaHectares?: number;
  landType?: string;
  cropDetails?: string;
  registrationDate?: string;
  boundaryDetails?: any;
  documentName: string;
  fileSize: string;
  documentType: string;
  fileBase64?: string;
  fileMimeType?: string;
  rawOcrText?: string;
  overallConfidence?: number;
  disputeRiskScore?: number;
  disputeRiskLevel?: 'Low' | 'Medium' | 'High';
  disputeReasons?: string[];
  fields?: Record<string, any>;
  autoExtract?: boolean;
}

export async function uploadLandRecord(formData: UploadRecordPayload): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>('/api/v1/records/upload', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
}

export async function analyzeDocument(fileBase64: string, fileName: string, mimeType?: string): Promise<ApiResponse<any>> {
  return apiFetch<any>('/api/v1/records/analyze-document', {
    method: 'POST',
    body: JSON.stringify({ fileBase64, fileName, mimeType })
  });
}

export async function triggerAiProcessing(recordId: string): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/process`, {
    method: 'POST'
  });
}

export async function updateRecordField(
  recordId: string,
  fieldName: string,
  newValue: string,
  action: 'accepted' | 'edited' | 'rejected',
  remarks?: string
): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/fields`, {
    method: 'PATCH',
    body: JSON.stringify({ fieldName, newValue, action, remarks })
  });
}

export async function approveLandRecord(
  recordId: string,
  remarks?: string,
  publishToCitizens = true
): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/approve`, {
    method: 'POST',
    body: JSON.stringify({ remarks, publishToCitizens })
  });
}

export async function publishLandRecord(
  recordId: string,
  remarks?: string
): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/publish`, {
    method: 'POST',
    body: JSON.stringify({ remarks })
  });
}

export async function rejectLandRecord(
  recordId: string,
  rejectionReason: string
): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/reject`, {
    method: 'POST',
    body: JSON.stringify({ rejectionReason })
  });
}

export async function returnLandRecord(
  recordId: string,
  notes: string
): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/return`, {
    method: 'POST',
    body: JSON.stringify({ notes })
  });
}

export async function assignVerifier(
  recordId: string,
  officerId: string
): Promise<ApiResponse<LandRecord>> {
  return apiFetch<LandRecord>(`/api/v1/records/${recordId}/assign`, {
    method: 'PATCH',
    body: JSON.stringify({ officerId })
  });
}

// ==========================================
// SEARCH & GIS APIS
// ==========================================

export async function semanticSearchRecords(query: string, filters: {
  stateFilter?: string;
  districtFilter?: string;
  villageFilter?: string;
  landTypeFilter?: string;
  statusFilter?: string;
} = {}): Promise<ApiResponse<{ parsedIntent: any; records: LandRecord[] }>> {
  return apiFetch('/api/v1/search/semantic', {
    method: 'POST',
    body: JSON.stringify({ query, ...filters })
  });
}

export async function getGisParcels(filters: {
  state?: string;
  district?: string;
  village?: string;
  risk?: string;
  landType?: string;
} = {}): Promise<ApiResponse<any[]>> {
  const query = new URLSearchParams(filters as any).toString();
  return apiFetch<any[]>(`/api/v1/gis/parcels${query ? `?${query}` : ''}`);
}

// ==========================================
// ANALYTICS & AUDIT LOGS
// ==========================================

export async function getAnalytics(district?: string): Promise<ApiResponse<AnalyticsSummary>> {
  const url = district && district !== 'All' ? `/api/v1/analytics?district=${encodeURIComponent(district)}` : '/api/v1/analytics';
  return apiFetch<AnalyticsSummary>(url);
}

export async function getAuditLogs(params: { search?: string; role?: string; recordId?: string; limit?: number } = {}): Promise<ApiResponse<AuditLogEntry[]>> {
  const query = new URLSearchParams(params as any).toString();
  return apiFetch<AuditLogEntry[]>(`/api/v1/audit-logs${query ? `?${query}` : ''}`);
}

// ==========================================
// NOTIFICATIONS
// ==========================================

export interface UserNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export async function getNotifications(): Promise<ApiResponse<UserNotification[]>> {
  return apiFetch<UserNotification[]>('/api/v1/notifications');
}

export async function markNotificationAsRead(id: string): Promise<ApiResponse<any>> {
  return apiFetch(`/api/v1/notifications/${id}/read`, { method: 'PATCH' });
}

export async function markAllNotificationsAsRead(): Promise<ApiResponse<any>> {
  return apiFetch('/api/v1/notifications/mark-all-read', { method: 'PATCH' });
}

// ==========================================
// USER MANAGEMENT (DISTRICT ADMIN)
// ==========================================

export async function getOfficersList(): Promise<ApiResponse<User[]>> {
  return apiFetch<User[]>('/api/v1/users');
}

export async function createOfficer(userData: {
  name: string;
  email: string;
  role: UserRole;
  district?: string;
  taluka?: string;
  designation?: string;
  phone?: string;
}): Promise<ApiResponse<User>> {
  return apiFetch<User>('/api/v1/users', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
}

export async function updateOfficer(id: string, updates: Partial<User>): Promise<ApiResponse<User>> {
  return apiFetch<User>(`/api/v1/users/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates)
  });
}

export async function resetOfficerPassword(id: string): Promise<ApiResponse<any>> {
  return apiFetch(`/api/v1/users/${id}/reset-password`, {
    method: 'POST'
  });
}

export async function getSystemIntegrations(): Promise<ApiResponse<any>> {
  return apiFetch('/api/v1/system/integrations');
}

