import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getStaffMembers } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults, FILTER_ALL } from '@/config/features';
import type { StaffMember } from '@/types';

// State management for staff
type StaffAction =
  | { type: 'ADD_STAFF'; staff: StaffMember }
  | { type: 'UPDATE_STAFF'; staffId: string; updates: Partial<StaffMember> }
  | { type: 'REMOVE_STAFF'; staffId: string }
  | { type: 'ROLLBACK'; staff: StaffMember[] };

function staffReducer(state: StaffMember[], action: StaffAction): StaffMember[] {
  switch (action.type) {
    case 'ADD_STAFF':
      return [...state, action.staff];
    case 'UPDATE_STAFF':
      return state.map(staff =>
        staff.id === action.staffId
          ? { ...staff, ...action.updates }
          : staff
      );
    case 'REMOVE_STAFF':
      return state.filter(staff => staff.id !== action.staffId);
    case 'ROLLBACK':
      return action.staff;
    default:
      return state;
  }
}

interface UseStaffDataOptions {
  searchQuery?: string;
  roleFilter?: string;
}

export function useStaffData(options: UseStaffDataOptions = {}) {
  const { searchQuery = '', roleFilter = FILTER_ALL } = options;
  const [staff, dispatch] = useReducer(staffReducer, getStaffMembers());
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      setError(new Error(result.error || 'Failed to load staff'));
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Update selectedStaff when staff state changes
  useEffect(() => {
    if (selectedStaff) {
      const updatedStaff = staff.find(s => s.id === selectedStaff.id);
      if (updatedStaff) {
        setSelectedStaff(updatedStaff);
      }
    }
  }, [staff, selectedStaff]);

  // Filter staff
  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            member.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === 'all' || member.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [staff, searchQuery, roleFilter]);

  // Calculate stats
  const stats = useMemo(() => ({
    total: staff.length,
    management: staff.filter(s => s.role === 'management').length,
    admin: staff.filter(s => s.role === 'admin').length,
    moderator: staff.filter(s => s.role === 'moderator').length,
  }), [staff]);

  return {
    data: staff,
    filteredStaff,
    selectedItem: selectedStaff,
    setSelectedItem: setSelectedStaff,
    dispatch,
    loading,
    error,
    stats,
    // Aliases for backward compatibility
    staff,
    selectedStaff,
    setSelectedStaff,
    refetch,
  };
}
