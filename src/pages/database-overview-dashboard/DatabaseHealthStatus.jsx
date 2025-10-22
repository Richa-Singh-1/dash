import React from 'react';
import Icon from '../../components/AppIcon';

const DatabaseHealthStatus = () => {
  const databases = [
    {
      id: 'prod-main',
      name: 'Production Main',
      status: 'healthy',
      uptime: '99.9%',
      connections: 245,
      maxConnections: 500,
      responseTime: '12ms',
      lastCheck: new Date(Date.now() - 30000)
    },
    {
      id: 'prod-analytics',
      name: 'Production Analytics',
      status: 'warning',
      uptime: '98.7%',
      connections: 180,
      maxConnections: 300,
      responseTime: '28ms',
      lastCheck: new Date(Date.now() - 45000)
    },
    {
      id: 'staging',
      name: 'Staging Environment',
      status: 'healthy',
      uptime: '99.5%',
      connections: 45,
      maxConnections: 200,
      responseTime: '8ms',
      lastCheck: new Date(Date.now() - 15000)
    },
    {
      id: 'dev',
      name: 'Development',
      status: 'critical',
      uptime: '95.2%',
      connections: 25,
      maxConnections: 100,
      responseTime: '156ms',
      lastCheck: new Date(Date.now() - 120000)
    },
    {
      id: 'backup',
      name: 'Backup Server',
      status: 'healthy',
      uptime: '100%',
      connections: 5,
      maxConnections: 50,
      responseTime: '4ms',
      lastCheck: new Date(Date.now() - 60000)
    }
  ];

  const getStatusConfig = (status) => {
    switch (status) {
      case 'healthy':
        return {
          color: 'text-success',
          bg: 'bg-success/10',
          border: 'border-success/20',
          icon: 'CheckCircle',
          pulse: 'animate-pulse'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bg: 'bg-warning/10',
          border: 'border-warning/20',
          icon: 'AlertTriangle',
          pulse: 'animate-pulse'
        };
      case 'critical':
        return {
          color: 'text-error',
          bg: 'bg-error/10',
          border: 'border-error/20',
          icon: 'XCircle',
          pulse: 'animate-pulse'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bg: 'bg-muted',
          border: 'border-border',
          icon: 'Circle',
          pulse: ''
        };
    }
  };

  const getConnectionPercentage = (current, max) => {
    return Math.round((current / max) * 100);
  };

  const formatLastCheck = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    
    if (seconds < 60) {
      return `${seconds}s ago`;
    } else {
      return `${minutes}m ago`;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="Database" size={20} className="text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Database Health</h3>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-xs text-muted-foreground">Live Status</span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {databases?.map((db) => {
          const config = getStatusConfig(db?.status);
          const connectionPercentage = getConnectionPercentage(db?.connections, db?.maxConnections);
          
          return (
            <div
              key={db?.id}
              className={`p-4 rounded-lg border transition-smooth hover:shadow-elevation-1 ${config?.bg} ${config?.border}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${config?.color?.replace('text-', 'bg-')} ${config?.pulse}`} />
                  <h4 className="text-sm font-medium text-foreground">{db?.name}</h4>
                </div>
                <Icon name={config?.icon} size={16} className={config?.color} />
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="ml-2 font-medium text-foreground">{db?.uptime}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Response:</span>
                  <span className="ml-2 font-medium text-foreground">{db?.responseTime}</span>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Connections</span>
                  <span className="text-foreground font-medium">
                    {db?.connections}/{db?.maxConnections} ({connectionPercentage}%)
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      connectionPercentage > 80 ? 'bg-error' : 
                      connectionPercentage > 60 ? 'bg-warning' : 'bg-success'
                    }`}
                    style={{ width: `${connectionPercentage}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 text-xs">
                <span className="text-muted-foreground">
                  Last check: {formatLastCheck(db?.lastCheck)}
                </span>
                <button className="text-primary hover:text-primary/80 transition-smooth">
                  Details
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-sm text-primary hover:text-primary/80 transition-smooth font-medium">
          Manage All Databases
        </button>
      </div>
    </div>
  );
};

export default DatabaseHealthStatus;