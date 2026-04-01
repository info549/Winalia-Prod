import { useRouter } from 'next/navigation';

/**
 * Hook to navigate back in browser history
 */
export function useGoBack() {
  const router = useRouter();

  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return goBack;
}