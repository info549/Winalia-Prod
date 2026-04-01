import React from 'react';
import { Eye, Edit2, Trash2, Users, Search } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { MobileCardList, MobileActionButton } from '@/components/common/MobileCardList';
import type { MobileCardItem } from '@/components/common/MobileCardList';
import { formatDateTime } from '@/lib/utils';
import { RoleBadge } from './RoleBadge';
import type { StaffMember } from '@/types';
import { staffRoleOptions } from '@/config/features';

interface StaffTableProps {
  staff: StaffMember[];
  searchQuery: string;
  roleFilter: string;
  onSearchChange: (query: string) => void;
  onRoleFilterChange: (role: string) => void;
  onViewStaff: (staff: StaffMember) => void;
  onEditStaff: (staff: StaffMember) => void;
  onRemoveStaff: (staffId: string) => void;
  onAddStaff: () => void;
}

export function StaffTable({
  staff,
  searchQuery,
  roleFilter,
  onSearchChange,
  onRoleFilterChange,
  onViewStaff,
  onEditStaff,
  onRemoveStaff,
  onAddStaff,
}: StaffTableProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 dark:border-gray-800">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search staff..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-transparent pl-10 pr-4 text-sm dark:border-gray-800 dark:text-white sm:w-64"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <select
          className="h-10 rounded-lg border border-gray-200 bg-transparent px-3 text-sm dark:border-gray-800 dark:text-white"
          value={roleFilter}
          onChange={(e) => onRoleFilterChange(e.target.value)}
        >
          {staffRoleOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Mobile card view */}
      <MobileCardList
        items={staff.map((member): MobileCardItem => ({
          id: member.id,
          primary: (
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{member.email}</p>
            </div>
          ),
          badge: <RoleBadge role={member.role} />,
          fields: [
            { label: 'Created By', value: member.createdBy || '-' },
            { label: 'Last Login', value: member.lastLoginAt ? formatDateTime(member.lastLoginAt) : 'Never' },
          ],
          actions: (
            <>
              <MobileActionButton onClick={() => onViewStaff(member)} icon={<Eye className="w-4 h-4" />} label="View staff" variant="primary">View</MobileActionButton>
              <MobileActionButton onClick={() => onEditStaff(member)} icon={<Edit2 className="w-4 h-4" />} label="Edit staff" />
              {member.role !== 'management' && (
                <MobileActionButton onClick={() => onRemoveStaff(member.id)} icon={<Trash2 className="w-4 h-4" />} label="Remove staff" variant="danger" />
              )}
            </>
          ),
        }))}
        emptyState={
          <EmptyState
            illustration={Users}
            label="No staff members found"
            description={
              searchQuery || roleFilter !== 'all'
                ? "No staff members match your current filters."
                : "No staff members have been added yet."
            }
            actionLabel="Add Staff Member"
            onAction={onAddStaff}
          />
        }
      />

      {/* Desktop table view */}
      <div className="hidden sm:block overflow-x-auto">
        <div className="min-w-[640px]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Email</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Role</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Created By</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Last Login</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staff.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      illustration={Users}
                      label="No staff members found"
                      description={
                        searchQuery || roleFilter !== 'all'
                          ? "No staff members match your current filters. Try adjusting your search or filter criteria."
                          : "No staff members have been added yet."
                      }
                      actionLabel="Add Staff Member"
                      onAction={onAddStaff}
                    />
                  </td>
                </tr>
              ) : (
                staff.map((member) => (
                  <tr
                    key={member.id}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{member.email}</td>
                    <td className="px-4 py-3">
                      <RoleBadge role={member.role} />
                    </td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{member.createdBy || '-'}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                      {member.lastLoginAt ? formatDateTime(member.lastLoginAt) : 'Never'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onViewStaff(member)}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
                          aria-label="View staff details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEditStaff(member)}
                          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
                          aria-label="Edit staff role"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        {member.role !== 'management' && (
                          <button
                            onClick={() => onRemoveStaff(member.id)}
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-error-500"
                            aria-label="Remove staff member"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
