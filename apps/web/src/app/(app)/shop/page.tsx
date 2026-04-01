import { getShopData } from '@/lib/(app)/shop/service';
import ShopClient from '@/components/(app)/shop/ShopClient';
import ShopError from '@/components/(app)/shop/ShopError';

/**
 * Shop Page - Server Component
 * Fetches initial shop data and passes it to the client component.
 * TODO: Add authentication and user-specific data when Supabase is integrated.
 */
export default async function ShopPage() {
  // TODO: Get user session when auth is ready
  // const supabase = createClient();
  // const { data: { user } } = await supabase.auth.getUser();

  const shopData = await getShopData();

  if (shopData.error && shopData.groups.length === 0) {
    return <ShopError message={shopData.error} />;
  }

  return (
    <ShopClient
      initialGroups={shopData.groups}
      initialBalance={shopData.userBalance}
      initialError={shopData.error}
      rotationEndsAt={shopData.rotationEndsAt}
    />
  );
}