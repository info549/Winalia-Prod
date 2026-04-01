'use client';

// Simple analytics tracking for signup funnel
// In production, this would integrate with Google Analytics, Mixpanel, or similar

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp: number;
}

class SignupAnalytics {
  private static events: AnalyticsEvent[] = [];
  private static isDevelopment = process.env.NODE_ENV === 'development';

  static track(event: string, properties?: Record<string, any>) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      properties,
      timestamp: Date.now(),
    };

    // Store events locally (in production, send to analytics service)
    this.events.push(analyticsEvent);

    // Log in development for debugging
    if (this.isDevelopment) {
      console.log(`📊 Analytics: ${event}`, properties);
    }

    // In production, you would send this to your analytics service
    // Example: gtag('event', event, properties);
    // Example: mixpanel.track(event, properties);
  }

  static identify(userId: string, traits?: Record<string, any>) {
    if (this.isDevelopment) {
      console.log(`📊 Analytics: Identify user ${userId}`, traits);
    }

    // In production: gtag('config', 'GA_MEASUREMENT_ID', { user_id: userId });
    // In production: mixpanel.identify(userId);
    // In production: mixpanel.people.set(traits);
  }

  static page(page: string) {
    this.track('page_view', { page });
  }

  static getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  static clear() {
    this.events = [];
  }
}

// Specific signup funnel events
export const SIGNUP_EVENTS = {
  // Funnel entry
  SIGNUP_PAGE_VIEW: 'signup_page_view',
  SIGNUP_METHOD_SELECTED: 'signup_method_selected',
  
  // OAuth events
  OAUTH_STARTED: 'oauth_started',
  OAUTH_COMPLETED: 'oauth_completed',
  OAUTH_FAILED: 'oauth_failed',
  
  // Step progression
  STEP_STARTED: 'step_started',
  STEP_COMPLETED: 'step_completed',
  STEP_SKIPPED: 'step_skipped',
  STEP_VALIDATION_FAILED: 'step_validation_failed',
  
  // Email verification
  VERIFICATION_EMAIL_SENT: 'verification_email_sent',
  VERIFICATION_EMAIL_CLICKED: 'verification_email_clicked',
  VERIFICATION_RESENT: 'verification_resent',
  
  // Social connections
  SOCIAL_CONNECT_STARTED: 'social_connect_started',
  SOCIAL_CONNECT_COMPLETED: 'social_connect_completed',
  SOCIAL_CONNECT_FAILED: 'social_connect_failed',
  
  // Completion
  ONBOARDING_COMPLETED: 'onboarding_completed',
  ONBOARDING_FAILED: 'onboarding_failed',
  
  // Errors
  ERROR_OCCURRED: 'error_occurred',
  FORM_VALIDATION_ERROR: 'form_validation_error',
} as const;

export default SignupAnalytics;
