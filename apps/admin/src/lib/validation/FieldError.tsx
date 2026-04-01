import React from 'react';

interface FieldErrorProps {
  /** The field key in the errors record */
  field: string;
  /** The errors record from parseForm or mapBackendErrors */
  errors: Record<string, string>;
  /** HTML id for aria-describedby linking (defaults to `${field}-error`) */
  id?: string;
}

/**
 * Inline field error message.
 * Renders nothing when the field has no error.
 *
 * Usage:
 * ```tsx
 * <input aria-describedby="reason-error" aria-invalid={!!errors.reason} />
 * <FieldError field="reason" errors={errors} />
 * ```
 */
export function FieldError({ field, errors, id }: FieldErrorProps) {
  const message = errors[field];
  if (!message) return null;

  return (
    <p
      id={id ?? `${field}-error`}
      role="alert"
      className="mt-1 text-sm text-error-500"
    >
      {message}
    </p>
  );
}