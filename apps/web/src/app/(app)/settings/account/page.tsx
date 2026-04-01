import AccountSettingsClient from '@/components/(app)/settings/AccountSettingsClient';
import { getUserSettingsData } from '@/lib/(app)/userSettingsData';

export default async function AccountSettingsPage() {
  const settings = await getUserSettingsData();
  return <AccountSettingsClient account={settings.account} />;
}
