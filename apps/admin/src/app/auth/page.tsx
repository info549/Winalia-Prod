"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AuthCard, AuthForm, DemoCredentials } from "@/components/auth";

export default function LoginPage() {
  const router = useRouter();
  const { user, login, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push(user?.role === 'journalist' ? '/blog' : '/');
    }
  }, [isAuthenticated, authLoading, router, user]);

  const handleSubmit = async (email: string, password: string) => {
    setError("");
    setIsLoading(true);

    if (!email || !password) {
      setError("Please enter both email and password");
      setIsLoading(false);
      return;
    }

    const result = await login(email, password);
    
    if (result.success) {
      // Journalists go straight to blog; others go to dashboard
      const target = result.role === 'journalist' ? '/blog' : '/';
      router.push(target);
    } else {
      setError(result.error || "Login failed");
      setIsLoading(false);
    }
  };

  // Show loading while checking auth status
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#080b12]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  return (
    <AuthCard>
      <AuthForm onSubmit={handleSubmit} error={error} isLoading={isLoading} />
      <DemoCredentials />
    </AuthCard>
  );
}