"use client";

import React, { useState } from 'react';
import { Mail, Send, Clock, CheckCircle2, XCircle, RefreshCw, Trash2 } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface Invitation {
  id: string;
  email: string;
  role: string;
  status: 'pending' | 'accepted' | 'expired' | 'revoked';
  sentAt: string;
  expiresAt: string;
  sentBy: string;
}

interface StaffInvitationsProps {
  invitations?: Invitation[];
  onSendInvitation?: () => void;
  onResendInvitation?: (invitationId: string) => void;
  onRevokeInvitation?: (invitationId: string) => void;
  onDeleteInvitation?: (invitationId: string) => void;
}

export default function StaffInvitations({
  invitations = [],
  onSendInvitation,
  onResendInvitation,
  onRevokeInvitation,
  onDeleteInvitation,
}: StaffInvitationsProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const mockInvitations: Invitation[] = invitations.length > 0 ? invitations : [
    {
      id: '1',
      email: 'john.doe@example.com',
      role: 'Admin',
      status: 'pending',
      sentAt: new Date(Date.now() - 86400000).toISOString(),
      expiresAt: new Date(Date.now() + 6 * 86400000).toISOString(),
      sentBy: 'Sarah Manager',
    },
    {
      id: '2',
      email: 'jane.smith@example.com',
      role: 'Journalist',
      status: 'accepted',
      sentAt: new Date(Date.now() - 172800000).toISOString(),
      expiresAt: new Date(Date.now() + 5 * 86400000).toISOString(),
      sentBy: 'Sarah Manager',
    },
    {
      id: '3',
      email: 'bob.wilson@example.com',
      role: 'Moderator',
      status: 'expired',
      sentAt: new Date(Date.now() - 864000000).toISOString(),
      expiresAt: new Date(Date.now() - 86400000).toISOString(),
      sentBy: 'John Admin',
    },
  ];

  const filteredInvitations = statusFilter === 'all' 
    ? mockInvitations 
    : mockInvitations.filter(inv => inv.status === statusFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
      case 'accepted':
        return 'bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-300 border-success-200 dark:border-success-800';
      case 'expired':
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700';
      case 'revoked':
        return 'bg-error-100 dark:bg-error-900/30 text-error-700 dark:text-error-300 border-error-200 dark:border-error-800';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'accepted':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'expired':
      case 'revoked':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Staff Invitations
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage pending and sent invitations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="expired">Expired</option>
            <option value="revoked">Revoked</option>
          </select>
          {onSendInvitation && (
            <button
              onClick={onSendInvitation}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
            >
              <Send className="w-4 h-4" />
              Send Invitation
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {filteredInvitations.map((invitation) => (
          <div
            key={invitation.id}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {invitation.email}
                    </p>
                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(invitation.status)}`}>
                      {getStatusIcon(invitation.status)}
                      {invitation.status.charAt(0).toUpperCase() + invitation.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-gray-600 dark:text-gray-400">
                    <div>
                      <span className="text-gray-500">Role:</span>{' '}
                      <span className="font-medium">{invitation.role}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Sent:</span>{' '}
                      <span>{formatDateTime(invitation.sentAt)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Expires:</span>{' '}
                      <span>{formatDateTime(invitation.expiresAt)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">By:</span>{' '}
                      <span>{invitation.sentBy}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 ml-4">
                {invitation.status === 'pending' && onResendInvitation && (
                  <button
                    onClick={() => onResendInvitation(invitation.id)}
                    className="p-2 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    title="Resend invitation"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
                {invitation.status === 'pending' && onRevokeInvitation && (
                  <button
                    onClick={() => onRevokeInvitation(invitation.id)}
                    className="p-2 rounded-lg text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors"
                    title="Revoke invitation"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
                {onDeleteInvitation && (
                  <button
                    onClick={() => onDeleteInvitation(invitation.id)}
                    className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    title="Delete invitation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredInvitations.length === 0 && (
        <div className="text-center py-12">
          <Mail className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 mb-4">No invitations found</p>
          {onSendInvitation && (
            <button
              onClick={onSendInvitation}
              className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
            >
              Send Your First Invitation
            </button>
          )}
        </div>
      )}
    </div>
  );
}
