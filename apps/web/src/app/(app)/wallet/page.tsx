import { redirect } from 'next/navigation';
import { WalletClient } from '@/components/(app)/wallet';
import { createClient } from '@/lib/supabase/server';
import { getWalletData } from '@/lib/(app)/wallet/service';
import { cookies } from 'next/headers';

export default async function WalletPage() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    redirect('/login');
  }
  
  const walletData = await getWalletData(user.id, cookieStore);
  
  return <WalletClient 
    balance={walletData.balance}
    transactions={walletData.transactions}
    paymentMethods={walletData.paymentMethods}
  />;
}