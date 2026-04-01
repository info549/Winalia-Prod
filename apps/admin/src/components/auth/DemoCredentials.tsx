import React from 'react';

export function DemoCredentials() {
  return (
    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-3">
        Demo Credentials
      </p>
      <div className="grid grid-cols-3 gap-3 text-xs">
        <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">Management</p>
          <p className="text-gray-500 dark:text-gray-400">john@winalia.com</p>
        </div>
        <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">Moderator</p>
          <p className="text-gray-500 dark:text-gray-400">sarah@winalia.com</p>
        </div>
        <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <p className="font-medium text-gray-900 dark:text-white">Journalist</p>
          <p className="text-gray-500 dark:text-gray-400">alex@winalia.com</p>
        </div>
      </div>
      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-2">
        Password: <code className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-800">admin123</code>
      </p>
    </div>
  );
}
