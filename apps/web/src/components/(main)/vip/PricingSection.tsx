'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import {
  staggerContainer,
  cardVariants,
  columnVariants,
  sectionVariants,
  sectionViewport,
  cardsViewport,
} from '@/components/shared/AnimationConfig';

const getPlanFeatures = (planKey: string) => {
  const features: Record<string, string[]> = {
    standard: ['No-fee tips', 'Exclusive avatar', 'Colored badge', '3 free snipes', 'Dedicated referral code'],
    plus: ['3 simultaneous matches', '24-hour withdrawals', 'Exclusive tournaments', '5 free snipes', 'Priority moderation'],
    premium: ['All Plus benefits', 'VIP Battle Pass Rewards', '10 free snipes', 'Access to exclusive giveaways', 'Premium status badge displayed'],
  };
  return features[planKey] || [];
};

export function VIPPricingSection() {
  const [activeTab, setActiveTab] = useState('euros');

  const planColumns = [
    { key: 'standard', label: 'Standard', price: activeTab === 'euros' ? '2.99' : '3.49', highlight: false },
    { key: 'plus', label: 'Plus', price: activeTab === 'euros' ? '5.99' : '6.99', highlight: false },
    { key: 'premium', label: 'Premium', price: activeTab === 'euros' ? '9.99' : '11.99', highlight: true },
  ];

  return (
    <motion.section 
      id="plans"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="w-full"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={sectionViewport} className="text-center mb-12">
          <motion.div variants={columnVariants} custom={{ delay: 0 }}>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Choose your VIP tier</h2>
          </motion.div>
          <motion.h2 variants={columnVariants} custom={{ delay: 0.1 }} className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: "Nunito, sans-serif" }}>
            <span className="text-gray-900">Choose your plan</span>
          </motion.h2>
          <motion.p variants={columnVariants} custom={{ delay: 0.2 }} className="text-gray-600 mb-3 max-w-2xl mx-auto">
            No commitment. Cancel anytime.
          </motion.p>
          <motion.p variants={columnVariants} custom={{ delay: 0.25 }} className="text-sm text-gray-500 mb-8">
            Two ways to pay: Winalia balance or EUR.
          </motion.p>
          
          <motion.div variants={columnVariants} custom={{ delay: 0.3 }} className="inline-flex items-center gap-2 bg-gray-100 rounded-full p-1 mb-8">
            <button 
              onClick={() => setActiveTab('wcoins')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${activeTab === 'wcoins' ? 'bg-gradient-to-r from-purple-600 to-rose-500 text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              W-Coins
            </button>
            <button 
              onClick={() => setActiveTab('euros')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${activeTab === 'euros' ? 'bg-gradient-to-r from-purple-600 to-rose-500 text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              EUR (Save from 20%)
            </button>
          </motion.div>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={cardsViewport} className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {planColumns.map((plan, index) => (
            <motion.div
              key={plan.key}
              variants={cardVariants}
              custom={index}
              whileHover="hover"
              style={{ minHeight: '560px' }}
              className={`relative bg-white backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 ${plan.highlight ? 'border-purple-300 shadow-xl shadow-purple-200/20' : 'border-gray-200 hover:border-purple-300/50'}`}
            >
              {plan.highlight && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-50/10 via-rose-50/10 to-purple-50/10 rounded-2xl blur-xl"></div>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-rose-500 text-white px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap shadow-lg">
                    0 for 1 month
                  </div>
                </>
              )}
              
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-6 h-6 rounded-full ${plan.key === 'premium' ? 'bg-purple-600' : plan.key === 'plus' ? 'bg-rose-500' : 'bg-purple-100'} flex items-center justify-center`}>
                    <Check className={`w-4 h-4 ${plan.key === 'premium' || plan.key === 'plus' ? 'text-white' : 'text-purple-600'}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{plan.label}</h3>
                </div>
                
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gray-900">{plan.price.replace('', '')}</span>
                  <span className="text-lg text-gray-500">{activeTab === 'euros' ? '' : ''}</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {getPlanFeatures(plan.key).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="absolute bottom-8 left-8 right-8">
                <AnimatedGradientButton href="/signup" fullWidth>
                  {plan.highlight ? 'Start free trial' : `Get ${plan.label}`}
                </AnimatedGradientButton>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
