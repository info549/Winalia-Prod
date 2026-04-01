'use client';

import { useEffect } from 'react';

export default function CloseWindowPage() {
  useEffect(() => {
    // Notify original tab that auth is complete
    if (typeof window !== 'undefined') {
      // Broadcast to other tabs
      if ('BroadcastChannel' in window) {
        const channel = new BroadcastChannel('winalia-magic-link');
        channel.postMessage({ type: 'MAGIC_LINK_SUCCESS' });
        channel.close();
      }
      
      // Also use localStorage for fallback
      localStorage.setItem('winalia_magic_link_success', Date.now().toString());
      
      // Try to close this window
      window.close();
      
      // If window.close() didn't work (mobile browsers), show message
      setTimeout(() => {
        // Force redirect after a moment if not closed
        window.location.href = '/dashboard';
      }, 500);
    }
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
        <p className="text-gray-600">Authentication complete. Closing window...</p>
        <p className="mt-2 text-sm text-gray-500">
          You can close this tab manually if it doesn&apos;t close automatically.
        </p>
      </div>
    </div>
  );
}
