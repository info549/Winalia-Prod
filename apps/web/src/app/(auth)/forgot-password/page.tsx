'use client';

import { AuthLayout, AuthCard, AuthFooter, ForgotPasswordForm } from '@/components/(auth)';

export default function ForgotPasswordPage() {
  return (
    <AuthLayout headerAction={{ label: 'Back to sign in', href: '/login' }}>
      <AuthCard
        title="Forgot password?"
        subtitle="We'll email you instructions to reset it."
      >
        <ForgotPasswordForm />
      </AuthCard>
      <AuthFooter />
    </AuthLayout>
  );
}