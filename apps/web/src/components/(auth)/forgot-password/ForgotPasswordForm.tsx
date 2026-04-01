'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { fadeUp, staggerContainer } from '@/components/shared/AnimationConfig';
import AuthInput from '../shared/AuthInput';
import { resetPasswordRequest } from '@/app/(auth)/forgot-password/actions';

const initialValues = {
  email: '',
};

export default function ForgotPasswordForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (email: string) => {
    if (!email) return 'Email is required';
    if (!email.includes('@')) return 'Please enter a valid email';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validate(values.email);
    if (error) {
      setErrors({ email: error });
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    
    const formData = new FormData();
    formData.append('email', values.email);
    
    const result = await resetPasswordRequest(formData);
    
    setIsSubmitting(false);
    
    if (result?.error) {
      setSubmitError(result.error);
    } else if (result?.success) {
      setIsSuccess(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ email: e.target.value });
    setErrors({});
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-4"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Check your email</h3>
        <p className="text-sm text-gray-600">
          We&apos;ve sent a password reset link to <strong>{values.email}</strong>
        </p>
        <Link
          href="/login"
          className="inline-block text-sm font-semibold text-winalia-violet hover:text-winalia-rose"
        >
          Back to sign in
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.form variants={staggerContainer} className="space-y-5" onSubmit={handleSubmit}>
      <motion.div variants={fadeUp}>
        <AuthInput
          id="email"
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="your.email@example.com"
          error={errors.email}
          value={values.email}
          onChange={handleChange}
        />
      </motion.div>

      {submitError && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-sm text-red-600"
        >
          {submitError}
        </motion.p>
      )}

      <motion.div variants={fadeUp}>
        <AnimatedGradientButton
          type="submit"
          fullWidth
          className="mt-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send reset link'}
        </AnimatedGradientButton>
      </motion.div>

      <motion.p variants={fadeUp} className="pt-2 text-center text-xs text-gray-500 sm:text-[13px]">
        Changed your mind?{' '}
        <Link href="/login" className="font-semibold text-winalia-violet hover:text-winalia-rose">
          Back to sign in
        </Link>
      </motion.p>
    </motion.form>
  );
}