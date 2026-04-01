import type { BlogArticleSummary } from '@/types';

export interface EnhancedBlogStats {
  totalArticles: number;
  totalTrend: number;
  totalSparkline: number[];
  activeDrafts: number;
  draftsTrend: number;
  draftsSparkline: number[];
  pendingReview: number;
  pendingTrend: number;
  pendingSparkline: number[];
  publishedThisMonth: number;
  publishedTrend: number;
  publishedSparkline: number[];
  totalViews: number;
  viewsTrend: number;
  viewsSparkline: number[];
  avgEngagement: number;
  engagementTrend: number;
  engagementSparkline: number[];
  scheduled: number;
  scheduledTrend: number;
  scheduledSparkline: number[];
  archived: number;
  archivedTrend: number;
  archivedSparkline: number[];
}

export function calculateEnhancedBlogStats(
  articles: BlogArticleSummary[]
): EnhancedBlogStats {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Basic counts
  const totalArticles = articles.length;
  const activeDrafts = articles.filter(a => a.status === 'draft').length;
  const pendingReview = articles.filter(a => a.status === 'pending_review').length;
  const archived = articles.filter(a => a.status === 'archived').length;
  const scheduled = articles.filter(a => a.scheduledPublishAt && a.status === 'approved').length;
  
  const publishedThisMonth = articles.filter(a => {
    if (a.status !== 'published' || !a.publishedAt) return false;
    const pubDate = new Date(a.publishedAt);
    return pubDate.getMonth() === currentMonth && pubDate.getFullYear() === currentYear;
  }).length;

  // Mock analytics data (in production, these would come from real analytics)
  const totalViews = Math.floor(totalArticles * 1250 + Math.random() * 500);
  const avgEngagement = 12.5 + Math.random() * 5;

  // Mock trend data (in production, calculate from historical data)
  return {
    totalArticles,
    totalTrend: 8.3,
    totalSparkline: [145, 152, 148, 160, 165, 172, 180],
    
    activeDrafts,
    draftsTrend: -5.2,
    draftsSparkline: [28, 26, 30, 27, 25, 24, 23],
    
    pendingReview,
    pendingTrend: 12.4,
    pendingSparkline: [8, 10, 9, 12, 14, 13, 15],
    
    publishedThisMonth,
    publishedTrend: 15.7,
    publishedSparkline: [12, 14, 13, 16, 18, 19, 22],
    
    totalViews,
    viewsTrend: 22.8,
    viewsSparkline: [18500, 19200, 20100, 21500, 22800, 24200, 25600],
    
    avgEngagement,
    engagementTrend: 6.3,
    engagementSparkline: [11.2, 11.8, 12.1, 12.5, 13.2, 13.8, 14.5],
    
    scheduled,
    scheduledTrend: 0,
    scheduledSparkline: [3, 4, 3, 5, 4, 5, 6],
    
    archived,
    archivedTrend: -8.1,
    archivedSparkline: [45, 43, 42, 40, 38, 37, 35],
  };
}