'use client';

import { motion } from 'framer-motion';
import { MAP_RULES } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function MapRulesSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="bg-white"
    >
      <motion.div variants={childVariants} className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">Map Rules</h2>
        <p className="mt-4 text-base text-gray-600 sm:text-lg">Specific rules and map codes for each game mode.</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MAP_RULES.map((map, index) => {
          const Icon = map.icon;
          const isRose = map.color === 'rose';
          return (
            <motion.div
              key={map.name}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="flex flex-col gap-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${isRose ? 'from-winalia-rose to-winalia-violet' : 'from-winalia-violet to-winalia-rose'} shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{map.name}</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className={`text-sm font-semibold uppercase tracking-wide ${isRose ? 'text-winalia-rose' : 'text-winalia-violet'}`}>
                    Map Code{map.mapCodes ? 's' : ''}:
                  </h4>
                  {map.mapCodes ? (
                    <ul className="mt-2 space-y-1">
                      {map.mapCodes.map((code, idx) => (
                        <li key={idx} className="text-xs font-mono text-gray-600">{code}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs font-mono text-gray-600">{map.mapCode}</p>
                  )}
                </div>

                <div>
                  <h4 className={`text-sm font-semibold uppercase tracking-wide ${isRose ? 'text-winalia-rose' : 'text-winalia-violet'}`}>Rules:</h4>
                  <ul className="mt-2 space-y-2">
                    {map.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                        <div className={`mt-1.5 h-1 w-1 flex-shrink-0 rounded-full ${isRose ? 'bg-winalia-rose' : 'bg-winalia-violet'}`} />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
