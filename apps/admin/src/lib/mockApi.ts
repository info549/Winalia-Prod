/**
 * Mock API Helper for Admin Panel
 * Simulates async API calls with configurable delay and success/failure
 * 
 * Usage:
 *   const result = await simulateApi({ delay: 500, shouldFail: false });
 *   if (result.success) { ... }
 * 
 * Future: Replace this with actual Supabase calls
 */

export interface ApiResponse<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface SimulateApiOptions {
  delay?: number;
  shouldFail?: boolean;
  failureMessage?: string;
}

/**
 * Simulates an API call with optional delay and failure
 */
export async function simulateApi<T = void>(
  options: SimulateApiOptions = {}
): Promise<ApiResponse<T>> {
  const {
    delay = 800,
    shouldFail = false,
    failureMessage = 'Operation failed',
  } = options;

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Simulate random failure (5% chance) if not explicitly set
  const randomFailure = Math.random() < 0.05;
  const failed = shouldFail || randomFailure;

  if (failed) {
    return {
      success: false,
      error: failureMessage,
    };
  }

  return {
    success: true,
  };
}

/**
 * Simulates an API call that returns data
 */
export async function simulateApiWithData<T>(
  data: T,
  options: SimulateApiOptions = {}
): Promise<ApiResponse<T>> {
  const result = await simulateApi<T>(options);
  
  if (result.success) {
    return {
      success: true,
      data,
    };
  }

  return result;
}

/**
 * Simulates a batch operation (e.g., bulk approve)
 */
export async function simulateBatchApi(
  count: number,
  options: SimulateApiOptions = {}
): Promise<ApiResponse<{ processed: number; failed: number }>> {
  const result = await simulateApi(options);

  if (result.success) {
    return {
      success: true,
      data: {
        processed: count,
        failed: 0,
      },
    };
  }

  return {
    success: false,
    error: result.error,
  };
}