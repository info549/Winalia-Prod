import { Suspense } from 'react';

import PremiumSettingsClient from '@/components/(app)/settings/PremiumSettingsClient';
import SettingsSkeleton from '@/components/(app)/settings/SettingsSkeleton';
import { getUserSettingsData } from '@/lib/(app)/userSettingsData';

export default async function PremiumSettingsPage() {
  const settings = await getUserSettingsData();

  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <PremiumSettingsClient premium={settings.premium} />
    </Suspense>
  );
}