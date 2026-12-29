const PARTNER_API =
  process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";

const TOKEN_KEY = "ecampus_partner_token";
const PARTNER_KEY = "ecampus_partner";

export interface PartnerUniversity {
  id: string;
  name: string;
  shortcode?: string;
  location?: string;
  logoUrl?: string;
}

export interface Partner {
  fullName: string;
  partnerCode: string;
  phone: string;
  email: string;
  emailVerified?: boolean;
  profileVerified?: boolean;
  partnerType?: string;
  workingModel?: string;
  organization?: string;
  bio?: string;
  city?: string;
  state?: string;
  profileImage?: string;
  assignedUniversities?: PartnerUniversity[];
}

export interface PartnerLead {
  id: string;
  studentName: string;
  dob?: string;
  state?: string;
  mobile: string;
  email: string;
  universityName: string;
  courseName: string;
  programCode: string;
  apiSuccess: boolean;
  apiStatus: string;
  apiMessage?: string;
  externalUserId?: string;
  createdAt?: string;
}

export class PartnerApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = "PartnerApiError";
  }
}

export function getPartnerToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function savePartner(partner: Partner) {
  localStorage.setItem(PARTNER_KEY, JSON.stringify(partner));
}

export function savePartnerSession(token: string, partner: Partner) {
  localStorage.setItem(TOKEN_KEY, token);
  savePartner(partner);
}

export function clearPartnerSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(PARTNER_KEY);
}

export function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  /** Shown when the API does not send its own message */
  fallback?: string;
  /** Login requests are sent before there is a token */
  auth?: boolean;
}

/** Calls the partner API and returns its JSON, or throws PartnerApiError with a message to show. */
export async function partnerRequest<T>(
  path: string,
  {
    method = "GET",
    body,
    fallback = "Something went wrong. Please try again.",
    auth = true,
  }: RequestOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getPartnerToken();
    if (!token) throw new PartnerApiError("Session expired. Please login again.", 401);
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${PARTNER_API}/partners${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new PartnerApiError(data?.message || fallback, res.status);
  return data as T;
}
