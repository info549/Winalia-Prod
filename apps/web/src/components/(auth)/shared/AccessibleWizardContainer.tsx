'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface AccessibleWizardContainerProps {
  children: ReactNode;
  step: number;
  totalSteps: number;
  stepTitle: string;
  onStepChange?: (step: number) => void;
}

export default function AccessibleWizardContainer({
  children,
  step,
  totalSteps,
  stepTitle,
  onStepChange
}: AccessibleWizardContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef(step);

  // Announce step changes to screen readers
  useEffect(() => {
    if (step !== previousStepRef.current && onStepChange) {
      onStepChange(step);
      previousStepRef.current = step;
    }
  }, [step, onStepChange]);

  // Focus management for keyboard navigation
  useEffect(() => {
    if (containerRef.current) {
      // Focus the first focusable element when step changes
      const focusableElements = containerRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length > 0) {
        const firstElement = focusableElements[0] as HTMLElement;
        firstElement.focus();
      }
    }
  }, [step]);

  return (
    <div
      ref={containerRef}
      role="main"
      aria-label={`Step ${step} of ${totalSteps}: ${stepTitle}`}
      tabIndex={-1}
    >
      {/* Screen reader announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Step ${step} of ${totalSteps}: ${stepTitle}`}
      </div>
      
      {/* Step progress indicator */}
      <div 
        role="progressbar" 
        aria-valuenow={step} 
        aria-valuemin={1} 
        aria-valuemax={totalSteps}
        aria-label="Signup progress"
        className="mb-6"
      >
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Step {step} of {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}% complete</span>
        </div>
        <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-winalia-violet to-winalia-rose transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {children}
    </div>
  );
}
