import { createServerClient } from '@/lib/supabase/server-helper';
import type { TimeRange } from './types';

/**
 * Get date range for time-based filtering
 */
export function getDateRange(timeRange: TimeRange): { start: Date; end: Date } {
  const now = new Date();
  let start: Date;
  let end = new Date();
  
  switch (timeRange) {
    case 'This Day':
      start = new Date(now.setHours(0, 0, 0, 0));
      break;
    case 'This Week':
      start = new Date(now.setDate(now.getDate() - now.getDay()));
      break;
    case 'This Season':
      // Get current season from database
      start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000); // Fallback: 30 days ago
      break;
    default:
      start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  }
  
  return { start, end };
}

/**
 * Get season dates from database
 */
export async function getSeasonDates(timeRange: TimeRange): Promise<{ start: Date; end: Date }> {
  const supabase = await createServerClient();
  
  if (timeRange === 'This Season') {
    const { data: currentSeason } = await supabase
      .from('seasons')
      .select('start_date, end_date')
      .eq('is_current', true)
      .single();
    
    if (currentSeason) {
      return {
        start: new Date(currentSeason.start_date),
        end: new Date(currentSeason.end_date),
      };
    }
  }
  
  // Fallback to default date calculation
  return getDateRange(timeRange);
}
