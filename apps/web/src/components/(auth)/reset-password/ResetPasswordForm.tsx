'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { fadeUp, staggerContainer } from '@/components/shared/AnimationConfig';
import AuthInput from '../shared/AuthInput';
import PasswordRequirements from '../shared/PasswordRequirements';
import { updatePassword } from '@/app/(auth)/reset-password/actions';

const initialValues = {
  password: '',
  confirmPassword: '',
};

// Local validation - no backend dependency
const validateResetPassword = (values: typeof initialValues) => {
  const errors: Record<string, string> = {};
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  return errors;
};

export default function ResetPasswordForm() {
  const router = useRouter();
  const [isSuccess, setIsSuccess] = useState(false);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateResetPassword(values);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    
    const formData = new FormData();
    formData.append('password', values.password);
    
    const result = await updatePassword(formData);
    
    setIsSubmitting(false);
    
    if (result?.error) {
      setSubmitError(result.error);
    } else {
      setIsSuccess(true);
    }
    // Server action will redirect on success
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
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
        <h3 className="text-lg font-bold text-gray-900">Password reset successful</h3>
        <p className="text-sm text-gray-600">
          Your password has been updated. Redirecting to dashboard...
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form variants={staggerContainer} className="space-y-5" onSubmit={handleSubmit}>
      <motion.div variants={fadeUp}>
        <AuthInput
          id="password"
          label="New password"
          type="password"
          icon={Lock}
          placeholder="Enter your new password"
          showPasswordToggle
          error={errors.password}
          required
          value={values.password}
          onChange={handleChange('password')}
        />
      </motion.div>

      <motion.div variants={fadeUp}>
        <AuthInput
          id="confirmPassword"
          label="Confirm password"
          type="password"
          icon={Lock}
          placeholder="Confirm your new password"
          showPasswordToggle
          error={errors.confirmPassword}
          required
          value={values.confirmPassword}
          onChange={handleChange('confirmPassword')}
        />
      </motion.div>

      <PasswordRequirements />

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
          {isSubmitting ? 'Resetting...' : 'Reset password'}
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