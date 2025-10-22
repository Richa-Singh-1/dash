import React from 'react';
import Icon from '../../components/AppIcon';

const AlertFeed = () => {
  const alerts = [
    {
      id: 1,
      severity: 'critical',
      title: 'High CPU Usage',
      database: 'Production Main',
      message: 'CPU utilization has exceeded 90% for the past 15 minutes',
      timestamp: new Date(Date.now() - 900000),
      acknowledged: false
    },
    {
      id: 2,
      severity: 'warning',
      title: 'Slow Query Detected',
      database: 'Production Analytics',
      message: 'Query execution time increased by 300% compared to baseline',
      timestamp: new Date(Date.now() - 1800000),
      acknowledged: false
    },
    {
      id: 3,
      severity: 'info',
      title: 'Backup Completed',
      database: 'Staging Environment',
      message: 'Scheduled backup completed successfully at 02:00 AM',
      timestamp: new Date(Date.now() - 14400000),
      acknowledged: true
    },
    {
      id: 4,
      severity: 'warning',
      title: 'Connection Pool Full',
      database: 'Development',
      message: 'Connection pool utilization at 95%, consider scaling',
      timestamp: new Date(Date.now() - 3600000),
      acknowledged: false
    },
    {
      id: 5,
      severity: 'critical',
      title: 'Disk Space Low',
      database: 'Production Main',
      message: 'Available disk space below 10% threshold',
      timestamp: new Date(Date.now() - 7200000),
      acknowledged: true
    }
  ];

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          color: 'text-error',
          bg: 'bg-error/10',
          border: 'border-error/20',
          icon: 'AlertTriangle'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          border: 'border-warning/20',
          icon: 'AlertCircle'
        };
      case 'info':
        return {
          color: 'text-primary',
          bg: 'bg-primary/10',
          border: 'border-primary/20',
          icon: 'Info'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted',
          border: 'border-border',
          icon: 'Bell'
        };
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return timestamp?.toLocaleDateString();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="Bell" size={20} className="text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Real-time Alerts</h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-muted-foreground">
            {alerts?.filter(alert => !alert?.acknowledged)?.length} unread
          </span>
          <Icon name="Settings" size={16} className="text-muted-foreground cursor-pointer hover:text-foreground transition-smooth" />
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts?.map((alert) => {
          const config = getSeverityConfig(alert?.severity);
          
          return (
            <div
              key={alert?.id}
              className={`p-4 rounded-lg border transition-smooth hover:shadow-elevation-1 ${config?.bg} ${config?.border} ${alert?.acknowledged ? 'opacity-60' : ''}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-1 rounded-full ${config?.bg}`}>
                  <Icon name={config?.icon} size={14} className={config?.color} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`text-sm font-medium ${config?.color}`}>
                      {alert?.title}
                    </h4>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(alert?.timestamp)}
                    </span>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">
                    {alert?.database}
                  </p>
                  
                  <p className="text-xs text-foreground leading-relaxed">
                    {alert?.message}
                  </p>
                  
                  {!alert?.acknowledged && (
                    <div className="flex items-center space-x-2 mt-3">
                      <button className="text-xs text-primary hover:text-primary/80 transition-smooth">
                        Acknowledge
                      </button>
                      <span className="text-xs text-muted-foreground">•</span>
                      <button className="text-xs text-primary hover:text-primary/80 transition-smooth">
                        View Details
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-sm text-primary hover:text-primary/80 transition-smooth font-medium">
          View All Alerts
        </button>
      </div>
    </div>
  );
};

export default AlertFeed;