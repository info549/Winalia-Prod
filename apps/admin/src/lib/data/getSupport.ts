/**
 * Server helper — Support
 * Single source of truth for support ticket data fetching.
 */
import { mockSupportTickets } from '@/data/mockData';
import type { SupportTicket } from '@/types';

export function getSupportTickets(): SupportTicket[] {
  return mockSupportTickets;
}

export function getSupportTicketById(id: string): SupportTicket | undefined {
  return mockSupportTickets.find(t => t.id === id);
}