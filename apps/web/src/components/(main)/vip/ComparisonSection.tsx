'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { VIP_COMPARISON_FEATURES } from '@/data/mocks/mainMocks';
import { childVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function VIPComparisonSection() {
  return (
    <motion.section
      id="compare"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="w-full"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div variants={childVariants} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">VIP vs Free</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">See what&apos;s included in each plan.</p>
        </motion.div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-4 px-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                <th className="py-4 px-4 text-center text-sm font-semibold text-gray-500">Free</th>
                <th className="py-4 px-4 text-center text-sm font-semibold text-gray-900">Standard</th>
                <th className="py-4 px-4 text-center text-sm font-semibold text-gray-900">Plus</th>
                <th className="py-4 px-4 text-center text-sm font-semibold text-purple-600">Premium</th>
              </tr>
            </thead>
            <tbody>
              {VIP_COMPARISON_FEATURES.map((feature, index) => (
                <tr key={feature.name} className={index % 2 === 0 ? 'bg-gray-50/50' : ''}>
                  <td className="py-3 px-4 text-sm text-gray-700">{feature.name}</td>
                  <td className="py-3 px-4 text-center">
                    {typeof feature.free === 'boolean' ? (
                      feature.free ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                    ) : (
                      <span className="text-sm text-gray-600">{feature.free}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {typeof feature.standard === 'boolean' ? (
                      feature.standard ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                    ) : (
                      <span className="text-sm text-gray-600">{feature.standard}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {typeof feature.plus === 'boolean' ? (
                      feature.plus ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                    ) : (
                      <span className="text-sm text-gray-600">{feature.plus}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center bg-purple-50/50">
                    {typeof feature.premium === 'boolean' ? (
                      feature.premium ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                    ) : (
                      <span className="text-sm font-semibold text-purple-600">{feature.premium}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.section>
  );
}
