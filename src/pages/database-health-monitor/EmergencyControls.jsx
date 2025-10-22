import React, { useState } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const EmergencyControls = () => {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const emergencyContacts = [
    {
      id: 1,
      name: 'Database Team Lead',
      role: 'Primary DBA',
      phone: '+1 (555) 123-4567',
      email: 'dba-lead@company.com',
      status: 'available'
    },
    {
      id: 2,
      name: 'DevOps On-Call',
      role: 'Infrastructure',
      phone: '+1 (555) 987-6543',
      email: 'devops-oncall@company.com',
      status: 'available'
    },
    {
      id: 3,
      name: 'Security Team',
      role: 'Security Incidents',
      phone: '+1 (555) 456-7890',
      email: 'security@company.com',
      status: 'busy'
    }
  ];

  const quickActions = [
    {
      id: 'restart-service',
      label: 'Restart Service',
      icon: 'RotateCcw',
      severity: 'warning',
      description: 'Restart database service'
    },
    {
      id: 'kill-connections',
      label: 'Kill Connections',
      icon: 'Unlink',
      severity: 'critical',
      description: 'Terminate all active connections'
    },
    {
      id: 'enable-readonly',
      label: 'Read-Only Mode',
      icon: 'Lock',
      severity: 'warning',
      description: 'Switch to read-only mode'
    },
    {
      id: 'scale-resources',
      label: 'Scale Resources',
      icon: 'TrendingUp',
      severity: 'info',
      description: 'Auto-scale database resources'
    }
  ];

  const handleEmergencyAction = (actionId) => {
    console.log(`Emergency action triggered: ${actionId}`);
    // In a real application, this would trigger the actual emergency action
  };

  const handleContactCall = (contact) => {
    window.open(`tel:${contact?.phone}`, '_self');
  };

  const handleContactEmail = (contact) => {
    window.open(`mailto:${contact?.email}?subject=Database Emergency Alert`, '_blank');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'text-success bg-green-50 border-green-200';
      case 'busy':
        return 'text-warning bg-amber-50 border-amber-200';
      case 'unavailable':
        return 'text-error bg-red-50 border-red-200';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-600 hover:bg-red-700 text-white';
      case 'warning':
        return 'bg-amber-600 hover:bg-amber-700 text-white';
      case 'info':
        return 'bg-blue-600 hover:bg-blue-700 text-white';
      default:
        return 'bg-gray-600 hover:bg-gray-700 text-white';
    }
  };

  return (
    <div className="space-y-6">
      {/* Auto-refresh Controls */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Settings" size={16} className="mr-2" />
          Monitoring Controls
        </h4>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-foreground">Auto-refresh</label>
              <p className="text-xs text-muted-foreground">Automatically update dashboard data</p>
            </div>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoRefresh ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoRefresh ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          {autoRefresh && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Interval:</span>
              <div className="flex space-x-1">
                {[10, 30, 60]?.map((interval) => (
                  <Button
                    key={interval}
                    variant={refreshInterval === interval ? "default" : "outline"}
                    size="xs"
                    onClick={() => setRefreshInterval(interval)}
                  >
                    {interval}s
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-foreground">Browser Notifications</label>
              <p className="text-xs text-muted-foreground">Alert notifications for critical events</p>
            </div>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notificationsEnabled ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
      {/* Emergency Contacts */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Phone" size={16} className="mr-2" />
          Emergency Contacts
        </h4>
        
        <div className="space-y-3">
          {emergencyContacts?.map((contact) => (
            <div key={contact?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h5 className="text-sm font-medium text-foreground">{contact?.name}</h5>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(contact?.status)}`}>
                    {contact?.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{contact?.role}</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Phone"
                  onClick={() => handleContactCall(contact)}
                  title="Call"
                />
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Mail"
                  onClick={() => handleContactEmail(contact)}
                  title="Email"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Zap" size={16} className="mr-2" />
          Emergency Actions
        </h4>
        
        <div className="space-y-2">
          {quickActions?.map((action) => (
            <Button
              key={action?.id}
              variant="outline"
              size="sm"
              iconName={action?.icon}
              iconPosition="left"
              onClick={() => handleEmergencyAction(action?.id)}
              className={`w-full justify-start ${getSeverityColor(action?.severity)} border-0`}
              title={action?.description}
            >
              <div className="flex flex-col items-start">
                <span className="font-medium">{action?.label}</span>
                <span className="text-xs opacity-80">{action?.description}</span>
              </div>
            </Button>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-amber-600 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-amber-800">Warning</p>
              <p className="text-xs text-amber-700">Emergency actions may impact system availability. Use with caution.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyControls;