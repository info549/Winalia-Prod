import { z } from 'zod';

// ── Field error extraction ───────────────────────────────────────────

/**
 * Flatten a ZodError into a Record<string, string> keyed by field path.
 * Only the first error per field is kept.
 */
export function flattenFieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || '_root';
    if (!result[key]) {
      result[key] = issue.message;
    }
  }
  return result;
}

// ── Safe parse wrapper ───────────────────────────────────────────────

type ParseSuccess<T> = { success: true; data: T; errors: null };
type ParseFailure = { success: false; data: null; errors: Record<string, string> };

/**
 * Parse form data against a zod schema.
 * Returns either `{ success: true, data }` or `{ success: false, errors }`.
 *
 * Usage:
 * ```ts
 * const result = parseForm(banUserSchema, { duration: '24h', reason: '' });
 * if (!result.success) {
 *   setErrors(result.errors);
 *   return;
 * }
 * await onBan(result.data.duration, result.data.reason);
 * ```
 */
export function parseForm<T>(
  schema: z.ZodType<T>,
  data: unknown
): ParseSuccess<T> | ParseFailure {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data, errors: null };
  }
  return { success: false, data: null, errors: flattenFieldErrors(result.error!) };
}

// ── Backend error mapping ────────────────────────────────────────────

/**
 * Standard shape returned by backend APIs.
 * Adjust to match your actual API error contract.
 */
export interface BackendFieldError {
  field: string;
  message: string;
  code?: string;
}

export interface BackendErrorResponse {
  message: string;
  errors?: BackendFieldError[];
  code?: string;
}

/**
 * Map a backend error response into the same `Record<string, string>`
 * format used by `parseForm`, so modals can display backend errors
 * identically to client-side validation errors.
 *
 * @param response  The error body from the API
 * @param fieldMap  Optional mapping from backend field names to form field names
 *                  e.g. `{ ban_reason: 'reason', ban_duration: 'duration' }`
 *
 * Usage:
 * ```ts
 * try {
 *   await api.banUser(userId, data);
 * } catch (err) {
 *   const mapped = mapBackendErrors(err.response.data, {
 *     ban_reason: 'reason',
 *   });
 *   setErrors(mapped);
 * }
 * ```
 */
export function mapBackendErrors(
  response: BackendErrorResponse,
  fieldMap?: Record<string, string>
): Record<string, string> {
  const result: Record<string, string> = {};

  if (response.errors && response.errors.length > 0) {
    for (const err of response.errors) {
      const key = fieldMap?.[err.field] ?? err.field;
      if (!result[key]) {
        result[key] = err.message;
      }
    }
  } else if (response.message) {
    result._root = response.message;
  }

  return result;
}

/**
 * Merge multiple error records (e.g. client + backend).
 * Later records override earlier ones for the same key.
 */
export function mergeErrors(
  ...sources: Record<string, string>[]
): Record<string, string> {
  return Object.assign({}, ...sources);
}