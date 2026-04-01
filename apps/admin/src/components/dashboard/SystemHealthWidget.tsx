import React from 'react';
import { Server, Database, Zap, Cog, HardDrive, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface ServiceStatus {
  name: string;
  status: 'healthy' | 'warning' | 'error';
  icon: React.ElementType;
  details?: string;
}

const services: ServiceStatus[] = [
  {
    name: 'API Server',
    status: 'healthy',
    icon: Server,
    details: '45ms avg response',
  },
  {
    name: 'Database',
    status: 'healthy',
    icon: Database,
    details: '12 active connections',
  },
  {
    name: 'Redis Cache',
    status: 'healthy',
    icon: Zap,
    details: '2.1GB / 4GB used',
  },
  {
    name: 'Background Jobs',
    status: 'warning',
    icon: Cog,
    details: '23 jobs in queue',
  },
  {
    name: 'File Storage',
    status: 'healthy',
    icon: HardDrive,
    details: '45% capacity',
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'healthy':
      return CheckCircle;
    case 'warning':
      return AlertCircle;
    case 'error':
      return XCircle;
    default:
      return CheckCircle;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'healthy':
      return 'text-success-600 dark:text-success-400';
    case 'warning':
      return 'text-warning-600 dark:text-warning-400';
    case 'error':
      return 'text-error-600 dark:text-error-400';
    default:
      return 'text-gray-600 dark:text-gray-400';
  }
};

export function SystemHealthWidget() {
  const lastBackup = new Date(Date.now() - 1000 * 60 * 60 * 2); // 2 hours ago

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">System Health</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success-500 animate-pulse"></div>
          <span className="text-sm text-success-600 dark:text-success-400 font-medium">All Systems Operational</span>
        </div>
      </div>

      <div className="space-y-3">
        {services.map((service) => {
          const ServiceIcon = service.icon;
          const StatusIcon = getStatusIcon(service.status);
          const statusColor = getStatusColor(service.status);

          return (
            <div
              key={service.name}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-gray-900 flex items-center justify-center">
                  <ServiceIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                    {service.name}
                  </p>
                  {service.details && (
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {service.details}
                    </p>
                  )}
                </div>
              </div>
              <StatusIcon className={`w-5 h-5 ${statusColor}`} />
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>Last Backup:</span>
          </div>
          <span className="font-medium text-gray-900 dark:text-white">
            {lastBackup.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}
