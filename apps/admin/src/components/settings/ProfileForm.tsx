import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { parseForm } from '@/lib/validation/helpers';
import { profileFormSchema, type ProfileFormInput } from '@/lib/validation/schemas';
import { FieldError } from '@/lib/validation/FieldError';
import { useAuth } from '@/context/AuthContext';
import { AvatarUploader } from './profile/AvatarUploader';
import { FormField } from './common/FormField';
import { SaveButton } from './common/SaveButton';
import { useAvatarUpload } from '@/hooks/settings/useAvatarUpload';

interface ProfileFormProps {
  onSubmit: (data: { firstName: string; lastName: string; email: string }) => Promise<boolean>;
  isSubmitting: boolean;
}

export function ProfileForm({ onSubmit, isSubmitting }: ProfileFormProps) {
  const { user } = useAuth();
  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Admin');
  const [email, setEmail] = useState('john@winalia.com');
  const [bio, setBio] = useState('');
  const [timezone, setTimezone] = useState('America/New_York');
  const [language, setLanguage] = useState('en');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const { uploadAvatar, isUploading } = useAvatarUpload();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSaveSuccess(false);

    const result = parseForm(profileFormSchema, { firstName, lastName, email });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    const success = await onSubmit(result.data);
    if (success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleAvatarUpload = async (file: File) => {
    const url = await uploadAvatar(file);
    if (url) {
      setAvatarPreview(url);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'management':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400';
      case 'admin':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400';
      case 'moderator':
        return 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Avatar Section */}
      <AvatarUploader
        currentAvatar={avatarPreview}
        initials={`${firstName.charAt(0)}${lastName.charAt(0)}`}
        onUpload={handleAvatarUpload}
        isUploading={isUploading}
      />

      {/* Personal Information */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Personal Information</h3>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full h-10 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 px-4 text-sm dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                disabled={isSubmitting}
                aria-required="true"
                aria-invalid={!!errors.firstName}
              />
              <FieldError field="firstName" errors={errors} />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full h-10 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 px-4 text-sm dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                disabled={isSubmitting}
                aria-required="true"
                aria-invalid={!!errors.lastName}
              />
              <FieldError field="lastName" errors={errors} />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 px-4 text-sm dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              disabled={isSubmitting}
              aria-required="true"
              aria-invalid={!!errors.email}
            />
            <FieldError field="email" errors={errors} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Role
            </label>
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center px-3 py-1.5 text-sm font-semibold rounded-lg capitalize ${getRoleColor(user?.role || 'admin')}`}>
                <Shield className="w-3.5 h-3.5 mr-1.5" />
                {user?.role || 'admin'}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Admin since Jan 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Preferences</h3>
        <div className="space-y-4">
          <FormField
            id="bio"
            label="Bio / Description"
            type="textarea"
            value={bio}
            onChange={setBio}
            placeholder="Tell us about yourself..."
            disabled={isSubmitting}
            rows={3}
            maxLength={500}
            showCharCount
            helpText="Brief description about yourself (max 500 characters)"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Time Zone
              </label>
              <select
                id="timezone"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full h-10 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 px-4 text-sm dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                disabled={isSubmitting}
              >
                <option value="America/New_York">Eastern Time (ET)</option>
                <option value="America/Chicago">Central Time (CT)</option>
                <option value="America/Denver">Mountain Time (MT)</option>
                <option value="America/Los_Angeles">Pacific Time (PT)</option>
                <option value="Europe/London">London (GMT)</option>
                <option value="Europe/Paris">Paris (CET)</option>
                <option value="Asia/Tokyo">Tokyo (JST)</option>
              </select>
            </div>

            <div>
              <label htmlFor="language" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Language
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full h-10 rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 px-4 text-sm dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                disabled={isSubmitting}
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <SaveButton
          isSubmitting={isSubmitting}
          isSuccess={saveSuccess}
          disabled={Object.keys(errors).length > 0}
        />
      </div>
    </form>
  );
}
