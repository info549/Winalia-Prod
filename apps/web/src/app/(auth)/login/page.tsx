import { AuthLayout, AuthCard, AuthFooter, LoginForm } from '@/components/(auth)';

type LoginPageSearchParams = {
  redirect?: string | string[];
};

type LoginPageProps = {
  searchParams?: Promise<LoginPageSearchParams>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const redirectUrl = Array.isArray(resolvedSearchParams?.redirect)
    ? resolvedSearchParams?.redirect[0]
    : resolvedSearchParams?.redirect;

  return (
    <AuthLayout headerAction={{ label: 'Create account', href: '/signup' }}>
      <AuthCard title="Sign in to Winalia">
        <LoginForm redirectUrl={redirectUrl} />
      </AuthCard>
      <AuthFooter />
    </AuthLayout>
  );
}