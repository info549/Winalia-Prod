'use client';

import { DragEvent, FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'pdf'];

export type AddressVerificationPayload = {
  proofFile: File;
};

export type AddressVerificationModalProps = {
  open: boolean;
  onClose: () => void;
  // Parent can perform the API call and optionally return false to indicate failure.
  onSubmit?: (payload: AddressVerificationPayload) => Promise<boolean | void> | boolean | void;
  isSubmitting?: boolean;
};

export default function AddressVerificationModal({
  open,
  onClose,
  onSubmit,
  isSubmitting = false,
}: AddressVerificationModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'address-verification-description';

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [didSucceed, setDidSucceed] = useState(false);
  const successRef = useRef<HTMLDivElement | null>(null);

  // Reset when opened
  useEffect(() => {
    if (!open) return;

    setFile(null);
    setPreview(null);
    setError(null);
    setDidSucceed(false);
  }, [open]);

  useEffect(() => {
    if (!open || !didSucceed) return;

    const timeoutId = window.setTimeout(() => {
      onClose();
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [open, didSucceed, onClose]);

  useEffect(() => {
    if (!open || !didSucceed) return;
    if (successRef.current) {
      try {
        successRef.current.focus();
      } catch {
        // ignore focus errors
      }
    }
  }, [open, didSucceed]);

  const generatePreview = (nextFile: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result !== 'string') return;
      setPreview(reader.result);
    };
    reader.readAsDataURL(nextFile);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreview(null);
    setError(null);
  };

  const canSubmit = !!file && !isSubmitting && !didSucceed;

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const [nextFile] = Array.from(files);
    if (!nextFile) return;

    const ext = nextFile.name.split('.').pop()?.toLowerCase();
    const mime = nextFile.type;
    const isImageMime = mime === 'image/jpeg' || mime === 'image/png';
    const isPdfMime = mime === 'application/pdf';
    const isAllowedExt = ext ? ALLOWED_EXTENSIONS.includes(ext) : false;
    const isValidType = isImageMime || isPdfMime || isAllowedExt;
    const isValidSize = nextFile.size <= MAX_FILE_SIZE_BYTES;

    if (!isValidType || !isValidSize) {
      const message = !isValidType
        ? 'Unsupported file type. Please upload a JPG, PNG or PDF file.'
        : 'File is too large. Please upload a file up to 10MB.';

      setError(message);
      setFile(null);
      setPreview(null);
      return;
    }

    setError(null);
    setFile(nextFile);
    generatePreview(nextFile);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
  };

  const handleDropzoneKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;

    event.preventDefault();
    const input = document.getElementById('address-proof-input') as HTMLInputElement | null;
    if (input) {
      input.click();
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit || !file) return;

    if (!onSubmit) {
      setDidSucceed(true);
      return;
    }

    const result = await onSubmit({ proofFile: file });
    if (result === false) return;

    setDidSucceed(true);
  };

  const baseDropClasses =
    'flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-4 py-8 text-center transition-colors sm:px-5 sm:py-6 min-h-[160px]';
  const dropClasses = `${baseDropClasses} ${
    dragActive
      ? 'border-winalia-violet bg-winalia-violet/5 text-winalia-violet'
      : 'border-gray-300/70 bg-white/5 text-gray-400 dark:border-white/20 dark:bg-white/5'
  }`;

  const isPdf = !!file && (file.type === 'application/pdf' || /\.pdf$/i.test(file.name));

  return (
    <Modal open={open} onClose={onClose} title="Lets verify my address" descriptionId={descriptionId}>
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
            Please upload a proof of address. Ensure the document is flat, clearly readable, and shows your full name and
            address.
          </p>
          <p className="text-[11px] text-gray-400 dark:text-white/60">
            Accepted: Utility bill, bank statement &lt;3 months
          </p>
          <p className="text-[11px] text-gray-400 dark:text-white/60">
            On mobile, you can use your camera to capture a clear photo of your document before uploading.
          </p>

          {didSucceed && (
            <div
              className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100"
              role="status"
              aria-live="polite"
              ref={successRef}
              tabIndex={-1}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <p className="flex-1">
                <span className="font-semibold">Document uploaded.</span>{' '}
                Your document is queued for review and this usually takes{' '}
                <span className="font-semibold">24–48 hours</span>.
              </p>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60">
              Proof of address
            </p>
            <div
              className={dropClasses}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              aria-label="Upload proof of address document"
              role="button"
              tabIndex={0}
              onKeyDown={handleDropzoneKeyDown}
            >
              {preview ? (
                isPdf ? (
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-semibold">PDF uploaded</span>
                    <p className="max-w-full truncate text-[11px] text-gray-400 dark:text-gray-300">{file?.name}</p>
                    <a
                      href={preview}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-medium text-winalia-violet underline-offset-2 hover:underline"
                    >
                      Open preview
                    </a>
                  </div>
                ) : (
                  <img
                    src={preview}
                    alt="Preview of your proof of address document"
                    className="h-32 w-full rounded-xl object-cover"
                  />
                )
              ) : (
                <>
                  <span className="text-xs font-semibold">Drag &amp; drop file here</span>
                  <span className="text-[11px] text-gray-400 dark:text-gray-300">
                    or click to browse supported formats (JPG, PNG, PDF)
                  </span>
                </>
              )}
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                className="sr-only"
                id="address-proof-input"
                onChange={(event) => handleFiles(event.target.files)}
              />
            </div>
            <label
              htmlFor="address-proof-input"
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Choose file
            </label>
            {file && !didSucceed && (
              <button
                type="button"
                onClick={handleRemoveFile}
                className="mt-1 text-[11px] font-medium text-gray-500 underline-offset-2 hover:underline dark:text-gray-300"
              >
                Remove file
              </button>
            )}
            {error && (
              <p className="mt-1 text-[11px] text-rose-400 dark:text-rose-300">{error}</p>
            )}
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
