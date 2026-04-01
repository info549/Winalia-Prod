'use client';

import { DragEvent, FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'pdf'];

export type IdentityVerificationPayload = {
  frontIdFile: File;
  backIdFile: File;
};

export type IdentityVerificationModalProps = {
  open: boolean;
  onClose: () => void;
  // Parent can perform the API call and optionally return false to indicate failure.
  onSubmit?: (payload: IdentityVerificationPayload) => Promise<boolean | void> | boolean | void;
  isSubmitting?: boolean;
};

export default function IdentityVerificationModal({
  open,
  onClose,
  onSubmit,
  isSubmitting = false,
}: IdentityVerificationModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'identity-verification-description';
  const [frontFile, setFrontFile] = useState<File | null>(null);
  const [backFile, setBackFile] = useState<File | null>(null);
  const [frontPreview, setFrontPreview] = useState<string | null>(null);
  const [backPreview, setBackPreview] = useState<string | null>(null);
  const [frontError, setFrontError] = useState<string | null>(null);
  const [backError, setBackError] = useState<string | null>(null);
  const [dragTarget, setDragTarget] = useState<'front' | 'back' | null>(null);
  const [didSucceed, setDidSucceed] = useState(false);
  const successRef = useRef<HTMLDivElement | null>(null);

  // Reset when opened
  useEffect(() => {
    if (!open) return;

    setFrontFile(null);
    setBackFile(null);
    setFrontPreview(null);
    setBackPreview(null);
    setFrontError(null);
    setBackError(null);
    setDidSucceed(false);
  }, [open]);

  useEffect(() => {
    if (!open || !didSucceed) return;

    const timeoutId = window.setTimeout(() => {
      onClose();
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [open, didSucceed, onClose]);

  const generatePreview = (file: File, target: 'front' | 'back') => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result !== 'string') return;
      if (target === 'front') {
        setFrontPreview(reader.result);
      } else {
        setBackPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = (target: 'front' | 'back') => {
    if (target === 'front') {
      setFrontFile(null);
      setFrontPreview(null);
      setFrontError(null);
    } else {
      setBackFile(null);
      setBackPreview(null);
      setBackError(null);
    }
  };

  const canSubmit = !!frontFile && !!backFile && !isSubmitting && !didSucceed;

  const handleFiles = (files: FileList | null, target: 'front' | 'back') => {
    if (!files || files.length === 0) return;
    const [file] = Array.from(files);
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    const mime = file.type;
    const isImageMime = mime === 'image/jpeg' || mime === 'image/png';
    const isPdfMime = mime === 'application/pdf';
    const isAllowedExt = ext ? ALLOWED_EXTENSIONS.includes(ext) : false;
    const isValidType = isImageMime || isPdfMime || isAllowedExt;
    const isValidSize = file.size <= MAX_FILE_SIZE_BYTES;

    if (!isValidType || !isValidSize) {
      const message = !isValidType
        ? 'Unsupported file type. Please upload a JPG, PNG or PDF file.'
        : 'File is too large. Please upload a file up to 10MB.';

      if (target === 'front') {
        setFrontError(message);
        setFrontFile(null);
        setFrontPreview(null);
      } else {
        setBackError(message);
        setBackFile(null);
        setBackPreview(null);
      }
      return;
    }

    if (target === 'front') {
      setFrontError(null);
      setFrontFile(file);
    } else {
      setBackError(null);
      setBackFile(file);
    }

    generatePreview(file, target);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>, target: 'front' | 'back') => {
    event.preventDefault();
    event.stopPropagation();
    setDragTarget(null);
    handleFiles(event.dataTransfer.files, target);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>, target: 'front' | 'back') => {
    event.preventDefault();
    event.stopPropagation();
    setDragTarget(target);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragTarget(null);
  };

  const handleDropzoneKeyDown = (event: KeyboardEvent<HTMLDivElement>, target: 'front' | 'back') => {
    if (event.key !== 'Enter' && event.key !== ' ') return;

    event.preventDefault();
    const inputId = target === 'front' ? 'front-id-input' : 'back-id-input';
    const input = document.getElementById(inputId) as HTMLInputElement | null;
    if (input) {
      input.click();
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit || !frontFile || !backFile) return;
    if (!onSubmit) {
      setDidSucceed(true);
      return;
    }

    const result = await onSubmit({ frontIdFile: frontFile, backIdFile: backFile });
    if (result === false) return;
    setDidSucceed(true);
  };

  const baseDropClasses =
    'flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-4 py-8 text-center transition-colors sm:px-5 sm:py-6 min-h-[160px]';
  const frontDropClasses = `${baseDropClasses} ${
    dragTarget === 'front'
      ? 'border-winalia-violet bg-winalia-violet/5 text-winalia-violet'
      : 'border-gray-300/70 bg-white/5 text-gray-400 dark:border-white/20 dark:bg-white/5'
  }`;

  const backDropClasses = `${baseDropClasses} ${
    dragTarget === 'back'
      ? 'border-winalia-violet bg-winalia-violet/5 text-winalia-violet'
      : 'border-gray-300/70 bg-white/5 text-gray-400 dark:border-white/20 dark:bg-white/5'
  }`;

  const isFrontPdf =
    !!frontFile && (frontFile.type === 'application/pdf' || /\.pdf$/i.test(frontFile.name));
  const isBackPdf =
    !!backFile && (backFile.type === 'application/pdf' || /\.pdf$/i.test(backFile.name));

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

  return (
    <Modal open={open} onClose={onClose} title="Lets verify my identity" descriptionId={descriptionId}>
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
            To complete your verification, please upload a valid identity document. Make sure details are clearly
            readable and not covered by glare or blur.
          </p>
          <p className="text-[11px] text-gray-400 dark:text-white/60">
            On mobile, you can use your camera to capture a clear photo of your ID before uploading.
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
                <span className="font-semibold">Documents uploaded.</span>{' '}
                Your documents are queued for review and this usually takes{' '}
                <span className="font-semibold">24	48 hours</span>.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Front of ID */}
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60">
                Front of ID
              </p>
              <div
                className={frontDropClasses}
                onDrop={(event) => handleDrop(event, 'front')}
                onDragOver={(event) => handleDragOver(event, 'front')}
                onDragLeave={handleDragLeave}
                aria-label="Upload front of ID card"
                role="button"
                tabIndex={0}
                onKeyDown={(event) => handleDropzoneKeyDown(event, 'front')}
              >
                {frontPreview ? (
                  isFrontPdf ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs font-semibold">PDF uploaded</span>
                      <p className="max-w-full truncate text-[11px] text-gray-400 dark:text-gray-300">
                        {frontFile?.name}
                      </p>
                      <a
                        href={frontPreview}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-medium text-winalia-violet underline-offset-2 hover:underline"
                      >
                        Open preview
                      </a>
                    </div>
                  ) : (
                    <img
                      src={frontPreview}
                      alt="Preview of the front of your ID document"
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
                  id="front-id-input"
                  onChange={(event) => handleFiles(event.target.files, 'front')}
                />
              </div>
              <label
                htmlFor="front-id-input"
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Choose file
              </label>
              {frontFile && !didSucceed && (
                <button
                  type="button"
                  onClick={() => handleRemoveFile('front')}
                  className="mt-1 text-[11px] font-medium text-gray-500 underline-offset-2 hover:underline dark:text-gray-300"
                >
                  Remove file
                </button>
              )}
              {frontError && (
                <p className="mt-1 text-[11px] text-rose-400 dark:text-rose-300">{frontError}</p>
              )}
            </div>

            {/* Back of ID */}
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/60">
                Back of ID
              </p>
              <div
                className={backDropClasses}
                onDrop={(event) => handleDrop(event, 'back')}
                onDragOver={(event) => handleDragOver(event, 'back')}
                onDragLeave={handleDragLeave}
                aria-label="Upload back of ID card"
                role="button"
                tabIndex={0}
                onKeyDown={(event) => handleDropzoneKeyDown(event, 'back')}
              >
                {backPreview ? (
                  isBackPdf ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs font-semibold">PDF uploaded</span>
                      <p className="max-w-full truncate text-[11px] text-gray-400 dark:text-gray-300">
                        {backFile?.name}
                      </p>
                      <a
                        href={backPreview}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-medium text-winalia-violet underline-offset-2 hover:underline"
                      >
                        Open preview
                      </a>
                    </div>
                  ) : (
                    <img
                      src={backPreview}
                      alt="Preview of the back of your ID document"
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
                  id="back-id-input"
                  onChange={(event) => handleFiles(event.target.files, 'back')}
                />
              </div>
              <label
                htmlFor="back-id-input"
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Choose file
              </label>
              {backFile && !didSucceed && (
                <button
                  type="button"
                  onClick={() => handleRemoveFile('back')}
                  className="mt-1 text-[11px] font-medium text-gray-500 underline-offset-2 hover:underline dark:text-gray-300"
                >
                  Remove file
                </button>
              )}
              {backError && (
                <p className="mt-1 text-[11px] text-rose-400 dark:text-rose-300">{backError}</p>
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

