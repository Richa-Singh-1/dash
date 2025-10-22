import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AlertStream = () => {
  const [alerts, setAlerts] = useState([]);
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState(new Set());

  const mockAlerts = [
    {
      id: 'alert-001',
      severity: 'critical',
      title: 'Database Connection Pool Exhausted',
      description: 'Production database connection pool has reached maximum capacity (100/100 connections)',
      database: 'prod-main',
      timestamp: new Date(Date.now() - 300000),
      category: 'connection',
      affectedSystems: ['API Gateway', 'User Service', 'Order Processing']
    },
    {
      id: 'alert-002',
      severity: 'warning',
      title: 'High Query Response Time',
      description: 'Average query response time exceeded 2s threshold (current: 2.8s)',
      database: 'prod-analytics',
      timestamp: new Date(Date.now() - 600000),
      category: 'performance',
      affectedSystems: ['Analytics Dashboard', 'Reporting Service']
    },
    {
      id: 'alert-003',
      severity: 'critical',
      title: 'Disk Space Critical',
      description: 'Database storage utilization at 95% capacity (1.9TB/2TB used)',
      database: 'prod-main',
      timestamp: new Date(Date.now() - 900000),
      category: 'storage',
      affectedSystems: ['All Services']
    },
    {
      id: 'alert-004',
      severity: 'info',
      title: 'Backup Completed Successfully',
      description: 'Scheduled backup completed for all production databases',
      database: 'all',
      timestamp: new Date(Date.now() - 1200000),
      category: 'backup',
      affectedSystems: []
    },
    {
      id: 'alert-005',
      severity: 'warning',
      title: 'Replication Lag Detected',
      description: 'Read replica lag increased to 45 seconds (threshold: 30s)',
      database: 'staging',
      timestamp: new Date(Date.now() - 1500000),
      category: 'replication',
      affectedSystems: ['Read Operations', 'Analytics Queries']
    },
    {
      id: 'alert-006',
      severity: 'critical',
      title: 'Failed Login Attempts Spike',
      description: 'Detected 150+ failed login attempts in last 5 minutes from IP range 192.168.1.0/24',
      database: 'prod-main',
      timestamp: new Date(Date.now() - 1800000),
      category: 'security',
      affectedSystems: ['Authentication Service']
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
    
    // Simulate real-time alerts
    const interval = setInterval(() => {
      const newAlert = {
        id: `alert-${Date.now()}`,
        severity: ['critical', 'warning', 'info']?.[Math.floor(Math.random() * 3)],
        title: 'New System Alert',
        description: 'Real-time monitoring detected an anomaly requiring attention',
        database: ['prod-main', 'prod-analytics', 'staging']?.[Math.floor(Math.random() * 3)],
        timestamp: new Date(),
        category: 'monitoring',
        affectedSystems: ['System Monitor']
      };
      
      setAlerts(prev => [newAlert, ...prev?.slice(0, 19)]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'warning':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'info':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      case 'info':
        return 'Info';
      default:
        return 'Circle';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'connection':
        return 'Link';
      case 'performance':
        return 'Zap';
      case 'storage':
        return 'HardDrive';
      case 'backup':
        return 'Archive';
      case 'replication':
        return 'Copy';
      case 'security':
        return 'Shield';
      default:
        return 'Bell';
    }
  };

  const handleAcknowledge = (alertId) => {
    setAcknowledgedAlerts(prev => new Set([...prev, alertId]));
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  const criticalAlerts = alerts?.filter(alert => alert?.severity === 'critical' && !acknowledgedAlerts?.has(alert?.id));
  const otherAlerts = alerts?.filter(alert => alert?.severity !== 'critical' || acknowledgedAlerts?.has(alert?.id));

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Real-time Alerts</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {criticalAlerts?.length} critical
            </span>
            <Button variant="ghost" size="sm" iconName="RefreshCw" />
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {/* Critical Alerts - Pinned to Top */}
        {criticalAlerts?.length > 0 && (
          <div className="p-4 bg-red-50 border-b border-red-200">
            <h4 className="text-sm font-medium text-red-800 mb-3 flex items-center">
              <Icon name="AlertTriangle" size={16} className="mr-2" />
              Critical Alerts
            </h4>
            <div className="space-y-3">
              {criticalAlerts?.map((alert) => (
                <div key={alert?.id} className="bg-white border border-red-200 rounded-lg p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(alert?.severity)}`}>
                          <Icon name={getSeverityIcon(alert?.severity)} size={12} className="mr-1" />
                          {alert?.severity?.toUpperCase()}
                        </span>
                        <span className="text-xs text-muted-foreground">{alert?.database}</span>
                      </div>
                      <h5 className="font-medium text-foreground text-sm mb-1">{alert?.title}</h5>
                      <p className="text-xs text-muted-foreground mb-2">{alert?.description}</p>
                      {alert?.affectedSystems?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {alert?.affectedSystems?.map((system, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {system}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{formatTimestamp(alert?.timestamp)}</span>
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleAcknowledge(alert?.id)}
                        >
                          Acknowledge
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Alerts */}
        <div className="p-4">
          <div className="space-y-3">
            {otherAlerts?.map((alert) => (
              <div key={alert?.id} className={`border rounded-lg p-3 transition-smooth hover:shadow-elevation-1 ${acknowledgedAlerts?.has(alert?.id) ? 'opacity-60' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <Icon name={getCategoryIcon(alert?.category)} size={16} className="text-muted-foreground mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(alert?.severity)}`}>
                          <Icon name={getSeverityIcon(alert?.severity)} size={12} className="mr-1" />
                          {alert?.severity?.toUpperCase()}
                        </span>
                        <span className="text-xs text-muted-foreground">{alert?.database}</span>
                      </div>
                      <h5 className="font-medium text-foreground text-sm mb-1">{alert?.title}</h5>
                      <p className="text-xs text-muted-foreground mb-2">{alert?.description}</p>
                      {alert?.affectedSystems?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {alert?.affectedSystems?.map((system, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                              {system}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{formatTimestamp(alert?.timestamp)}</span>
                        {!acknowledgedAlerts?.has(alert?.id) && (
                          <Button
                            variant="ghost"
                            size="xs"
                            onClick={() => handleAcknowledge(alert?.id)}
                          >
                            Acknowledge
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertStream;