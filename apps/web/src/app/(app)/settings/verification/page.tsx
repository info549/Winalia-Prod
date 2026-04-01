import VerificationSettingsClient from '@/components/(app)/settings/VerificationSettingsClient';
import { getUserSettingsData } from '@/lib/(app)/userSettingsData';

export default async function VerificationSettingsPage() {
  const settings = await getUserSettingsData();
  return <VerificationSettingsClient verification={settings.verification} />;
}