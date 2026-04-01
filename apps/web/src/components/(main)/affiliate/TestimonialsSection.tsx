'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { AFFILIATE_TESTIMONIALS } from '@/data/mocks/mainMocks';
import { staggerContainer, childVariants } from '@/components/shared/AnimationConfig';

export function AffiliateTestimonialsSection() {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 via-purple-200 to-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-purple-700"
        >
          Testimonials
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Partners already scaling with Winalia</h2>
        <p className="mt-3 text-sm text-gray-600">Hear it directly from the community turning invites into rewards.</p>
      </motion.div>

      <motion.div variants={childVariants} className="rounded-3xl border border-white/60 bg-white/95 p-6 shadow-xl backdrop-blur sm:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          {AFFILIATE_TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={childVariants}
              className="rounded-3xl border border-gray-100/80 bg-white/90 p-6 shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose text-white">
                <Quote className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base text-gray-700">"{testimonial.quote}"</p>
              <p className="mt-4 text-sm font-semibold text-gray-900">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
