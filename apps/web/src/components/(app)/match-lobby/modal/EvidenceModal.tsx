'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FileText, Upload, X, Image as ImageIcon } from 'lucide-react';
import ModalShell from './ModalShell';
import Image from 'next/image';

export interface EvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (evidence: { text: string; images: File[] }) => void;
  initialEvidence?: string;
}

export default function EvidenceModal({
  isOpen,
  onClose,
  onSubmit,
  initialEvidence = ''
}: EvidenceModalProps) {
  const [evidenceText, setEvidenceText] = useState(initialEvidence);
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validImages = files.filter(file => file.type.startsWith('image/'));
    
    if (validImages.length > 0) {
      setImages(prev => [...prev, ...validImages]);
      
      // Create preview URLs
      validImages.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreviews(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (evidenceText.trim() || images.length > 0) {
      onSubmit({ text: evidenceText.trim(), images });
      setEvidenceText('');
      setImages([]);
      setImagePreviews([]);
      onClose();
    }
  };

  return (
    <ModalShell 
      isOpen={isOpen} 
      onClose={onClose} 
      size="lg"
      ariaLabel="Submit evidence modal"
      ariaDescribedBy="evidence-description"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-6">
          <div className="mb-4 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10">
              <FileText className="h-8 w-8 text-winalia-violet" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">Submit Evidence</h2>
          <p id="evidence-description" className="text-gray-600 dark:text-white/70 text-center mb-4">
            Upload screenshots and provide a description to support your claim. Our staff will review your evidence carefully.
          </p>
        </div>

        <div className="mb-4">
          <label htmlFor="evidence-textarea" className="block text-sm font-medium text-gray-600 dark:text-white/70 mb-2">
            Evidence Description
          </label>
          <textarea
            id="evidence-textarea"
            value={evidenceText}
            onChange={(e) => setEvidenceText(e.target.value)}
            placeholder="Describe what happened during the match..."
            rows={4}
            aria-label="Evidence description"
            className="w-full rounded-xl bg-white dark:bg-[#0d0b1a] border border-gray-300 dark:border-white/10 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-1 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] resize-none"
          />
        </div>

        {/* Image Upload Section */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 dark:text-white/70 mb-2">
            Screenshots (Optional)
          </label>
          
          {/* Upload Button */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
            aria-label="Upload screenshot files"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full rounded-xl border-2 border-dashed border-gray-300 dark:border-white/20 bg-gray-100 dark:bg-white/5 px-4 py-6 hover:border-winalia-violet/40 hover:bg-gray-200 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 transition-all"
          >
            <div className="flex flex-col items-center gap-2">
              <Upload className="h-8 w-8 text-gray-600 dark:text-white/50" />
              <span className="text-sm font-medium text-gray-600 dark:text-white/70">
                Click to upload screenshots
              </span>
              <span className="text-xs text-gray-600 dark:text-white/50">
                PNG, JPG up to 10MB each
              </span>
            </div>
          </button>

          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative group">
                  <div className="relative aspect-square rounded-lg overflow-hidden border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5">
                    <Image
                      src={preview}
                      alt={`Evidence ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-colors"
                    aria-label={`Remove screenshot ${index + 1}`}
                  >
                    <X className="h-3.5 w-3.5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 rounded-xl border-2 border-gray-300 dark:border-white/10 bg-transparent px-6 py-3 text-sm sm:text-base font-bold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] transition-all"
            aria-label="Cancel submitting evidence"
            type="button"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={!evidenceText.trim() && images.length === 0}
            className="flex-1 rounded-xl bg-gradient-to-r from-winalia-rose to-winalia-violet px-6 py-3 text-sm sm:text-base font-bold text-white shadow-md hover:shadow-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#0d0b1a] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Submit evidence"
            type="button"
          >
            Submit Evidence {images.length > 0 && `(${images.length} ${images.length === 1 ? 'image' : 'images'})`}
          </motion.button>
        </div>
      </div>
    </ModalShell>
  );
}
