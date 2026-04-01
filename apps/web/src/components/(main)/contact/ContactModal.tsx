'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Tag, MessageSquare, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const modalVariants = {
    hidden: { opacity: 0, y: 32, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      y: 24,
      scale: 0.96,
      transition: { duration: 0.35, ease: 'easeInOut' },
    },
  } as const;

  const formVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  } as const;

  const fieldVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  } as const;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] bg-black/40 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-purple-100/80 bg-white px-0 py-0 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] sm:px-0 sm:py-0 dark:border-white/10 dark:bg-transparent"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-winalia-rose/15 via-transparent to-winalia-violet/15 opacity-80 dark:from-winalia-rose/25 dark:to-winalia-violet/20" />
              <div className="relative rounded-[28px] bg-white px-6 py-8 sm:px-8 sm:py-10 dark:bg-[#070b16]">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white sm:right-6 sm:top-6"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Header */}
              <motion.div variants={fieldVariants} className="mb-8 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-winalia-violet/80 dark:text-winalia-rose/80">Need help?</p>
                <h2 className="mt-1 text-2xl font-bold text-gray-900 sm:text-[26px] dark:text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  Contact our support team
                </h2>
                <p className="mt-2 text-sm text-gray-500 dark:text-white/60">
                  We'll get back to you within 24 hours.
                </p>
              </motion.div>

              {/* Form */}
              <motion.form variants={formVariants} initial="hidden" animate="visible" className="space-y-5">
                <motion.div variants={fieldVariants} className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-medium text-gray-700 sm:text-sm dark:text-white/80">
                    Name
                  </label>
                  <div className="group relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet dark:text-purple-300" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-purple-100 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/70 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/60 dark:focus:bg-white/10 dark:focus:ring-white/20"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fieldVariants} className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-medium text-gray-700 sm:text-sm dark:text-white/80">
                    Email
                  </label>
                  <div className="group relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet dark:text-purple-300" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-purple-100 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/70 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/60 dark:focus:bg-white/10 dark:focus:ring-white/20"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fieldVariants} className="space-y-2">
                  <label htmlFor="subject" className="block text-xs font-medium text-gray-700 sm:text-sm dark:text-white/80">
                    Subject
                  </label>
                  <div className="group relative">
                    <Tag className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet dark:text-purple-300" />
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-purple-100 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/70 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/60 dark:focus:bg-white/10 dark:focus:ring-white/20"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fieldVariants} className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-medium text-gray-700 sm:text-sm dark:text-white/80">
                    Message
                  </label>
                  <div className="group relative">
                    <MessageSquare className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet dark:text-purple-300" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full resize-none rounded-2xl border border-purple-100 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 shadow-sm transition-all duration-200 focus:border-winalia-violet/70 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/60 dark:focus:bg-white/10 dark:focus:ring-white/20"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fieldVariants}>
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    className="mt-6 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-winalia-rose/60 sm:py-3.5 sm:text-base"
                  >
                    <span className="flex items-center gap-2">
                      Send message
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </button>
                </motion.div>
              </motion.form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
