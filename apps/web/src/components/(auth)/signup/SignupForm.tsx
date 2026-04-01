'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { fadeUp, staggerContainer } from '@/components/shared/AnimationConfig';
import AuthInput from '../shared/AuthInput';
import SocialButtons from '../shared/SocialButtons';
import TermsNotice from '../shared/TermsNotice';
import OnboardingModal from '../shared/OnboardingModal';
import EpicGamesModal from '../shared/EpicGamesModal';
import { signup } from '@/app/(auth)/signup/actions';

const initialValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  dateOfBirth: '',
  agreeToTerms: 'false',
};

// Simple validation without backend
const validateSignup = (values: typeof initialValues) => {
  const errors: Record<string, string> = {};
  if (!values.username) errors.username = 'Username is required';
  if (!values.email) errors.email = 'Email is required';
  if (!values.password) errors.password = 'Password is required';
  if (values.password.length < 8) errors.password = 'Password must be at least 8 characters';
  if (values.password !== values.confirmPassword) errors.confirmPassword = 'Passwords do not match';
  if (!values.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
  if (values.agreeToTerms !== 'true') errors.agreeToTerms = 'You must agree to the terms';
  return errors;
};

export default function SignupForm() {
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showEpicModal, setShowEpicModal] = useState(false);
  const [ageError, setAgeError] = useState('');
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateAge = (dateOfBirth: string): string | null => {
    if (!dateOfBirth) return 'Date of birth is required';
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 13) return 'You must be at least 13 years old';
    if (age > 120) return 'Please enter a valid date of birth';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateSignup(values);
    
    // Check age
    const ageValidation = validateAge(values.dateOfBirth);
    if (ageValidation) {
      setAgeError(ageValidation);
      validationErrors.dateOfBirth = ageValidation;
    }
    
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    
    const formData = new FormData();
    formData.append('email', values.email);
    formData.append('password', values.password);
    formData.append('username', values.username);
    formData.append('date_of_birth', values.dateOfBirth);
    
    const result = await signup(formData);
    
    setIsSubmitting(false);
    
    if (result?.error) {
      setSubmitError(result.error);
    } else if (result?.requiresEmailConfirmation) {
      setSubmitError('Check your email to confirm your account');
    } else if (result?.success) {
      // Show onboarding modal
      setShowOnboardingModal(true);
    }
    // Success will redirect via server action if session available
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
    if (field === 'dateOfBirth') {
      setAgeError('');
    }
  };

  const handleOnboardingComplete = async (data: { platform: string; region: string }) => {
    console.log('Onboarding data:', data);
    setShowOnboardingModal(false);
    setShowEpicModal(true);
  };

  const handleEpicComplete = (epicId: string | null) => {
    setShowEpicModal(false);
    console.log('Epic connection completed:', epicId);
    // Dashboard redirect is handled by server action after onboarding
  };

  const handleGoogleSignup = () => {
    // TODO: Implement OAuth
    console.log('Google signup - not implemented');
  };

  const handleDiscordSignup = () => {
    // TODO: Implement OAuth
    console.log('Discord signup - not implemented');
  };

  return (
    <>
      <motion.form variants={staggerContainer} className="space-y-4" onSubmit={handleSubmit}>
        <motion.div variants={fadeUp}>
          <AuthInput
            id="username"
            label="Username"
            type="text"
            icon={User}
            placeholder="Choose a username"
            error={errors.username}
            required
            value={values.username}
            onChange={handleChange('username')}
          />
        </motion.div>

        <motion.div variants={fadeUp}>
          <AuthInput
            id="email"
            label="Email"
            type="email"
            icon={Mail}
            placeholder="your.email@example.com"
            error={errors.email}
            required
            value={values.email}
            onChange={handleChange('email')}
          />
        </motion.div>

        <motion.div variants={fadeUp}>
          <AuthInput
            id="password"
            label="Password"
            type="password"
            icon={Lock}
            placeholder="Create a strong password"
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
            label="Confirm Password"
            type="password"
            icon={Lock}
            placeholder="Confirm your password"
            error={errors.confirmPassword}
            required
            value={values.confirmPassword}
            onChange={handleChange('confirmPassword')}
          />
        </motion.div>

        <motion.div variants={fadeUp} className="space-y-1.5">
          <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
            Date of Birth
          </label>
          <div className="group relative">
            <Calendar className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
            <input
              id="dateOfBirth"
              type="date"
              value={values.dateOfBirth}
              onChange={handleChange('dateOfBirth')}
              max={new Date().toISOString().split('T')[0]}
              className="w-full rounded-2xl border border-purple-100 bg-white py-2.5 pl-12 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/60 focus:ring-2 focus:ring-purple-100 focus:outline-none"
              required
            />
          </div>
          {(ageError || errors.dateOfBirth) && (
            <p className="mt-1 text-sm text-red-600">{ageError || errors.dateOfBirth}</p>
          )}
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
          <AnimatedGradientButton type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create account'}
            {!isSubmitting && <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />}
          </AnimatedGradientButton>
        </motion.div>

        <SocialButtons
          onGoogleClick={handleGoogleSignup}
          onDiscordClick={handleDiscordSignup}
          isLoading={isSubmitting}
        />

        <TermsNotice />

        <motion.p variants={fadeUp} className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-winalia-violet transition-colors hover:text-winalia-rose">
            Log in
          </Link>
        </motion.p>
      </motion.form>

      <OnboardingModal open={showOnboardingModal} onComplete={handleOnboardingComplete} />
      <EpicGamesModal open={showEpicModal} onComplete={handleEpicComplete} />
    </>
  );
}