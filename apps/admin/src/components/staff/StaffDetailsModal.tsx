"use client";

import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { formatDateTime } from '@/lib/utils';
import { RoleBadge } from './RoleBadge';
import type { StaffMember, StaffRole } from '@/types';

const rolePermissions: Record<StaffRole, string[]> = {
  management: ['Full access to all pages', 'Manage all staff members', 'Access all admin functions'],
  admin: ['Access Matches pages only', 'View matches', 'Assign Win/Loss', 'Cancel matches'],
  moderator: ['Access Matches pages only', 'View matches', 'Interact in match chat only', 'Cannot assign win/loss or cancel'],
  journalist: ['Access Blog pages only', 'Create & edit own articles', 'Submit articles for review'],
};

interface StaffDetailsModalProps {
  staff: StaffMember;
  onClose: () => void;
}

export function StaffDetailsModal({ staff, onClose }: StaffDetailsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="staff-details-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-lg w-[calc(100%-2rem)] rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="staff-details-title" className="text-xl font-bold text-gray-900 dark:text-white">
            Staff Details
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close staff details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Name</p>
              <p className="font-medium text-gray-900 dark:text-white">{staff.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
              <p className="font-medium text-gray-900 dark:text-white">{staff.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
              <RoleBadge role={staff.role} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Created By</p>
              <p className="font-medium text-gray-900 dark:text-white">{staff.createdBy || '-'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Created At</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {formatDateTime(staff.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Last Login</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {staff.lastLoginAt ? formatDateTime(staff.lastLoginAt) : 'Never'}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Permissions</p>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              {rolePermissions[staff.role].map((permission, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-brand-500 mt-0.5">•</span>
                  <span>{permission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
