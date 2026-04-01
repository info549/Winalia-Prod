'use client';

import { AuthLayout, AuthCard, AuthFooter, ResetPasswordForm } from '@/components/(auth)';

export default function ResetPasswordPage() {
  return (
    <AuthLayout headerAction={{ label: 'Back to sign in', href: '/login' }}>
      <AuthCard
        title="Reset your password"
        subtitle="Set a new password to secure your account."
      >
        <ResetPasswordForm />
      </AuthCard>
      <AuthFooter />
    </AuthLayout>
  );
}