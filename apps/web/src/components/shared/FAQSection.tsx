import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { sectionVariants, childVariants, sectionViewport } from '@/components/shared/AnimationConfig';

// Default FAQ data that can be overridden via props
const defaultFaqData = [
  {
    question: 'What is Winalia?',
    answer:
      'Winalia is a competitive gaming platform that turns every Fortnite match into real rewards.\n\nPlay Ranked to earn W-Coins and seasonal rewards for free, or join WinaMatch to play for real stakes and win money instantly.\n\nDesigned by gamers for gamers, Winalia makes esports accessible to everyone—turning your time, skills, and passion into real rewards.',
  },
  {
    question: 'How can I earn rewards on Winalia?',
    answer:
      'Every Fortnite match you play has value on Winalia—your time and skill finally pay off.\n\nCompete in Ranked mode to climb the leaderboard and earn W-Coins, gift cards, and seasonal rewards for free. Or join WinaMatch to challenge other players and win money instantly.\n\nWinalia rewards performance—whether you play to improve or to earn, every match counts.',
  },
  {
    question: 'How do I start playing?',
    answer:
      'Joining Winalia takes less than a minute.\n\n• Create your account\nIt\'s free and only takes a few clicks.\n\n• Choose your mode\nPlay Ranked to earn W-Coins and prizes for free, or join WinaMatch to compete and win money instantly.\n\n• Play and get rewarded\nJump into your Fortnite match—every game you play counts toward real rewards.\n\nWinalia turns your time and skill into something that truly pays off: real rewards, real competition, and real progress with every match.',
  },
  {
    question: 'How do I get paid?',
    answer:
      'You earn. You withdraw.\n\nWinalia offers three secure withdrawal options: PayPal, bank transfer, and crypto.\n\nAll payouts are verified and processed within 72 hours, or under 24 hours for VIP members.\n\nYou decide when to cash out.',
  },
  {
    question: 'How can I get help or report an issue?',
    answer:
      'Our support team is available 24/7 to assist you.\n\nYou can reach us through:\n\n• Discord\nHead to the #open-a-ticket channel to get assistance from our team.\n\n• Email\nContact us at support@winalia.gg.\n\n• Contact Us\nGet a reply within 24 hours for general questions or partnership requests.',
  },
];

type FAQ = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  title?: string;
  subtitle?: string;
  faqs?: FAQ[];
  badgeLabel?: string;
  className?: string;
};

export function FAQSection({
  title = "Still have questions",
  subtitle = "We have the answers",
  faqs = defaultFaqData,
  badgeLabel = "FAQ",
  className = "",
}: FAQSectionProps) {
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    setOpenFaqs(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className={className}>
      <motion.div 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
      >
        <motion.div variants={childVariants} custom={0} className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
          <p className="mt-2 text-sm text-gray-600 max-w-3xl mx-auto">{subtitle}</p>
        </motion.div>

        <motion.div
          variants={childVariants}
          custom={0.05}
          className="mt-8 rounded-3xl border border-purple-100/80 bg-white/95 p-6 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] backdrop-blur sm:p-8"
        >
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                <button
                  onClick={() => toggleFaq(index)}
                  className="group flex w-full items-center justify-between py-2 text-left font-medium text-gray-900 focus:outline-none"
                  aria-expanded={openFaqs.includes(index)}
                >
                  <span className="group-hover:text-purple-700 transition-colors">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaqs.includes(index) ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-700"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaqs.includes(index) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      {faq.answer.includes('\n') ? (
                        <div className="pt-4 pb-2 text-gray-600 text-sm leading-relaxed space-y-4">
                          {faq.answer.split('\n').map((line, i) => (
                            line.trim() ? (
                              <p key={i} className={line.startsWith('•') ? 'pl-4' : ''}>
                                {line}
                              </p>
                            ) : null
                          ))}
                        </div>
                      ) : (
                        <p className="pt-4 pb-2 text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
