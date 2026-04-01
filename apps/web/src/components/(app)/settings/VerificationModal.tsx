'use client';

import { FormEvent, useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { z } from 'zod';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type VerificationFormPayload = {
  firstName: string;
  lastName: string;
  day: string;
  month: string;
  year: string;
  nationality: string;
  address: string;
  city: string;
  postalCode: string;
  employmentStatus: 'employed' | 'unemployed' | 'retired' | 'student' | '';
};

export type VerificationModalProps = {
  open: boolean;
  onClose: () => void;
  // Parent can perform API call and optionally return boolean for success.
  onSubmit?: (payload: VerificationFormPayload) => Promise<boolean | void> | boolean | void;
  isSubmitting?: boolean;
};

const EMPLOYMENT_OPTIONS: Array<{ value: VerificationFormPayload['employmentStatus']; label: string }> = [
  { value: '', label: 'Select status' },
  { value: 'employed', label: 'Employed' },
  { value: 'unemployed', label: 'Unemployed' },
  { value: 'retired', label: 'Retired' },
  { value: 'student', label: 'Student' },
];

const NATIONALITY_OPTIONS: Array<{ value: string; label: string }> = [
  { value: '', label: 'Select nationality' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'es', label: 'Spanish' },
  { value: 'it', label: 'Italian' },
  { value: 'gb', label: 'British' },
  { value: 'us', label: 'American' },
  { value: 'ca', label: 'Canadian' },
  { value: 'other', label: 'Other' },
];

const verificationSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
    day: z.string().min(1, 'Day is required'),
    month: z.string().min(1, 'Month is required'),
    year: z.string().min(1, 'Year is required'),
    nationality: z.string().min(1, 'Nationality is required'),
    address: z.string().trim().min(1, 'Residential address is required'),
    city: z.string().trim().min(1, 'City is required'),
    postalCode: z.string().trim().min(1, 'Postal code is required'),
    employmentStatus: z.enum(['employed', 'unemployed', 'retired', 'student'], {
      errorMap: () => ({ message: 'Employment status is required' }),
    }),
  })
  .superRefine((data, ctx) => {
    const dayNumber = Number.parseInt(data.day, 10);
    const monthNumber = Number.parseInt(data.month, 10);
    const yearNumber = Number.parseInt(data.year, 10);

    if (
      Number.isNaN(dayNumber) ||
      Number.isNaN(monthNumber) ||
      Number.isNaN(yearNumber) ||
      monthNumber < 1 ||
      monthNumber > 12 ||
      dayNumber < 1 ||
      dayNumber > 31
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['dateOfBirth'],
        message: 'Please enter a valid date of birth.',
      });
      return;
    }

    const candidate = new Date(yearNumber, monthNumber - 1, dayNumber);
    if (
      candidate.getFullYear() !== yearNumber ||
      candidate.getMonth() !== monthNumber - 1 ||
      candidate.getDate() !== dayNumber
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['dateOfBirth'],
        message: 'Please enter a valid date of birth.',
      });
    }
  });

type VerificationFormErrors = {
  firstName?: string;
  lastName?: string;
  day?: string;
  month?: string;
  year?: string;
  nationality?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  employmentStatus?: string;
  dateOfBirth?: string;
};

export default function VerificationModal({ open, onClose, onSubmit, isSubmitting = false }: VerificationModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'verification-modal-description';

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [nationality, setNationality] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [employmentStatus, setEmploymentStatus] = useState<VerificationFormPayload['employmentStatus']>('');

  const [errors, setErrors] = useState<VerificationFormErrors>({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [didSucceed, setDidSucceed] = useState(false);

  const dayOptions = useMemo(() => Array.from({ length: 31 }, (_, index) => String(index + 1)), []);
  const monthOptions = useMemo(
    () => [
      { value: '1', label: 'January' },
      { value: '2', label: 'February' },
      { value: '3', label: 'March' },
      { value: '4', label: 'April' },
      { value: '5', label: 'May' },
      { value: '6', label: 'June' },
      { value: '7', label: 'July' },
      { value: '8', label: 'August' },
      { value: '9', label: 'September' },
      { value: '10', label: 'October' },
      { value: '11', label: 'November' },
      { value: '12', label: 'December' },
    ],
    [],
  );

  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const years: string[] = [];
    for (let y = currentYear; y >= currentYear - 100; y -= 1) {
      years.push(String(y));
    }
    return years;
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    // Reset form state when the modal is opened.
    setErrors({});
    setIsFormValid(false);
    setDidSucceed(false);
  }, [open]);

  const currentValues: VerificationFormPayload = {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    day,
    month,
    year,
    nationality,
    address: address.trim(),
    city: city.trim(),
    postalCode: postalCode.trim(),
    employmentStatus,
  };

  useEffect(() => {
    const result = verificationSchema.safeParse(currentValues);

    if (!result.success) {
      const fieldErrors: VerificationFormErrors = {};

      for (const issue of result.error.issues) {
        const pathKey = (issue.path[0] as keyof VerificationFormErrors | undefined) ?? 'dateOfBirth';
        if (!fieldErrors[pathKey]) {
          fieldErrors[pathKey] = issue.message;
        }
      }

      setErrors(fieldErrors);
      setIsFormValid(false);
    } else {
      setErrors({});
      setIsFormValid(true);
    }
  }, [currentValues.firstName, currentValues.lastName, currentValues.day, currentValues.month, currentValues.year, currentValues.nationality, currentValues.address, currentValues.city, currentValues.postalCode, currentValues.employmentStatus]);

  useEffect(() => {
    if (!open || !didSucceed) return;

    const timeoutId = window.setTimeout(() => {
      onClose();
    }, 2000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [open, didSucceed, onClose]);

  const canSubmit = isFormValid && !isSubmitting && !didSucceed;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    if (!onSubmit) {
      setDidSucceed(true);
      return;
    }

    const result = await onSubmit(currentValues);
    if (result === false) return;

    setDidSucceed(true);
  };

  return (
    <Modal open={open} onClose={onClose} title="Verify my account" descriptionId={descriptionId}>
      <motion.form
        onSubmit={handleSubmit}
        className="flex h-full flex-col justify-between space-y-4 sm:space-y-5"
        variants={variants.fadeInUp(10)}
        initial="hidden"
        animate="visible"
        exit="hidden"
        aria-describedby={descriptionId}
      >
        <div className="flex-1 space-y-4 overflow-y-auto pr-1 sm:space-y-5">
          <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70">
            To verify your account, please provide your details. This helps us keep your account secure and comply with
            regulations.
          </p>

          {didSucceed && (
            <div
              className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100"
              role="status"
              aria-live="polite"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <p className="flex-1">
                Verification submitted. Your details are queued for review and this usually takes <span className="font-semibold">24–48 hours</span>.
              </p>
            </div>
          )}

          {/* Name */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="verification-first-name"
                className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
              >
                First name
              </label>
              <input
                id="verification-first-name"
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                autoComplete="given-name"
                aria-required="true"
                aria-label="First name"
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && (
                <p className="text-xs text-red-500" role="alert">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="verification-last-name"
                className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
              >
                Last name
              </label>
              <input
                id="verification-last-name"
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                autoComplete="family-name"
                aria-required="true"
                aria-label="Last name"
                aria-invalid={!!errors.lastName}
              />
              {errors.lastName && (
                <p className="text-xs text-red-500" role="alert">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Date of birth */}
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60">
              Date of birth
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1.5">
                <label htmlFor="verification-dob-day" className="sr-only">
                  Day
                </label>
                <select
                  id="verification-dob-day"
                  value={day}
                  onChange={(event) => setDay(event.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-white px-2 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                  aria-required="true"
                  aria-label="Day of birth"
                >
                  <option value="">Day</option>
                  {dayOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="verification-dob-month" className="sr-only">
                  Month
                </label>
                <select
                  id="verification-dob-month"
                  value={month}
                  onChange={(event) => setMonth(event.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-white px-2 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                  aria-required="true"
                  aria-label="Month of birth"
                >
                  <option value="">Month</option>
                  {monthOptions.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="verification-dob-year" className="sr-only">
                  Year
                </label>
                <select
                  id="verification-dob-year"
                  value={year}
                  onChange={(event) => setYear(event.target.value)}
                  className="w-full rounded-2xl border border-gray-200 bg-white px-2 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                  aria-required="true"
                  aria-label="Year of birth"
                >
                  <option value="">Year</option>
                  {yearOptions.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {errors.dateOfBirth && (
              <p className="text-xs text-red-500" role="alert">
                {errors.dateOfBirth}
              </p>
            )}
          </div>

          {/* Nationality */}
          <div className="space-y-1.5">
            <label
              htmlFor="verification-nationality"
              className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
            >
              Nationality
            </label>
            <select
              id="verification-nationality"
              value={nationality}
              onChange={(event) => setNationality(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
              aria-required="true"
              aria-label="Nationality"
            >
              {NATIONALITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.nationality && (
              <p className="text-xs text-red-500" role="alert">
                {errors.nationality}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="space-y-1.5">
            <label
              htmlFor="verification-address"
              className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
            >
              Residential address
            </label>
            <input
              id="verification-address"
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
              autoComplete="street-address"
              aria-required="true"
              aria-label="Residential address"
            />
            {errors.address && (
              <p className="text-xs text-red-500" role="alert">
                {errors.address}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="verification-city"
                className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
              >
                City
              </label>
              <input
                id="verification-city"
                type="text"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                autoComplete="address-level2"
                aria-required="true"
                aria-label="City"
              />
              {errors.city && (
                <p className="text-xs text-red-500" role="alert">
                  {errors.city}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="verification-postal"
                className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
              >
                Postal code
              </label>
              <input
                id="verification-postal"
                type="text"
                value={postalCode}
                onChange={(event) => setPostalCode(event.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                autoComplete="postal-code"
                aria-required="true"
                aria-label="Postal code"
              />
              {errors.postalCode && (
                <p className="text-xs text-red-500" role="alert">
                  {errors.postalCode}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="verification-employment"
                className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60"
              >
                Employment status
              </label>
              <select
                id="verification-employment"
                value={employmentStatus}
                onChange={(event) => setEmploymentStatus(event.target.value as VerificationFormPayload['employmentStatus'])}
                className="w-full rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-winalia-violet focus:ring-2 focus:ring-winalia-violet/40 dark:border-white/15 dark:bg-[#050816] dark:text-white"
                aria-required="true"
                aria-label="Employment status"
              >
                {EMPLOYMENT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.employmentStatus && (
                <p className="text-xs text-red-500" role="alert">
                  {errors.employmentStatus}
                </p>
              )}
            </div>
          </div>
        </div>

        {didSucceed ? (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-emerald-400/70 px-5 py-2 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/20"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-winalia-violet px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-winalia-violet/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Submitting…' : 'Submit'}
            </button>
          </div>
        )}
      </motion.form>
    </Modal>
  );
}
