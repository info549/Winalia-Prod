/**
 * Server helper — Blog
 * Single source of truth for blog article data fetching.
 */
import { mockBlogArticles, mockArticleVersions, mockBlogNotifications, mockBlogCategories, mockBlogTags } from '@/data/mockData';
import type { BlogArticle, BlogArticleSummary, ArticleVersion, BlogNotification, BlogCategoryEntity, BlogTagEntity } from '@/types';

/** Strip content body to produce a summary projection. */
function toSummary(article: BlogArticle): BlogArticleSummary {
  const { content: _content, ...summary } = article;
  return summary;
}

export function getBlogArticles(): BlogArticleSummary[] {
  return mockBlogArticles.map(toSummary);
}

export function getBlogArticleById(id: string): BlogArticle | undefined {
  return mockBlogArticles.find((a) => a.id === id);
}

export function getMyArticles(authorId: string): BlogArticleSummary[] {
  return mockBlogArticles
    .filter((a) => a.authorId === authorId)
    .map(toSummary);
}

export function getArticleVersions(articleId: string): ArticleVersion[] {
  return mockArticleVersions
    .filter((v) => v.articleId === articleId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getNotificationsForUser(userId: string): BlogNotification[] {
  return mockBlogNotifications
    .filter((n) => n.recipientId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getBlogCategories(): BlogCategoryEntity[] {
  return [...mockBlogCategories].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getBlogTags(): BlogTagEntity[] {
  return [...mockBlogTags].sort((a, b) => a.name.localeCompare(b.name));
}