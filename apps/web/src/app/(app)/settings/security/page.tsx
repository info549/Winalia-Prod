import { Suspense } from 'react';

import SecuritySettingsClient from '@/components/(app)/settings/SecuritySettingsClient';
import SettingsSkeleton from '@/components/(app)/settings/SettingsSkeleton';
import { getUserSettingsData } from '@/lib/(app)/userSettingsData';

export default async function SecuritySettingsPage() {
  const settings = await getUserSettingsData();

  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <SecuritySettingsClient security={settings.security} />
    </Suspense>
  );
}