import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import WCoinIcon from '@/components/shared/WCoinIcon';

export function AffiliateEmptyState() {
  return (
    <section className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#131b36] via-[#0a0f1f] to-[#050814] px-6 py-16 text-center text-white shadow-[0_15px_35px_rgba(5,8,20,0.45)]">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose">
        <DollarSign className="h-10 w-10" />
      </div>
      <h2 className="text-2xl font-bold">Become an Affiliate</h2>
      <p className="mt-2 max-w-md text-white/70">
        Earn commissions by promoting Winalia. Share your unique link and get paid for every player you bring.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { value: '15%', label: 'Commission Rate' },
          { value: '50', label: 'Min Payout', showCoin: true },
          { value: 'Monthly', label: 'Payouts' },
        ].map((item) => (
          <motion.div
            key={item.label}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-xl bg-white/10 px-6 py-4"
          >
            <p className="text-2xl font-bold">{'showCoin' in item && item.showCoin ? <span className="inline-flex items-center gap-1">{item.value}<WCoinIcon size={24} /></span> : item.value}</p>
            <p className="text-xs text-white/60">{item.label}</p>
          </motion.div>
        ))}
      </div>
      <AnimatedGradientButton href="/affiliate-program" size="md" className="mt-8">
        Apply Now
      </AnimatedGradientButton>
    </section>
  );
}