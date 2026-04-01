/**
 * Server helper — Staff
 * Single source of truth for staff member data fetching.
 */
import { mockStaffMembers } from '@/data/mockData';
import type { StaffMember } from '@/types';

export function getStaffMembers(): StaffMember[] {
  return mockStaffMembers;
}

export function getStaffById(id: string): StaffMember | undefined {
  return mockStaffMembers.find(s => s.id === id);
}