import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import StatusCard from './StatusCard';
import AlertStream from './AlertStream';
import HealthMetricsChart from './HealthMetricsChart';
import DatabaseInstancesGrid from './DatabaseInstancesGrid';
import EmergencyControls from './EmergencyControls';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DatabaseHealthMonitor = () => {
  const [criticalAlerts, setCriticalAlerts] = useState(3);
  const [warningAlerts, setWarningAlerts] = useState(7);
  const [infoAlerts, setInfoAlerts] = useState(12);
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const statusMetrics = [
    {
      title: 'Database Availability',
      value: '99.9',
      unit: '%',
      status: 'healthy',
      icon: 'Database',
      trend: 0.1,
      threshold: '99.5%'
    },
    {
      title: 'Connection Health',
      value: '847',
      unit: '/1000',
      status: 'healthy',
      icon: 'Link',
      trend: -2.3,
      threshold: '900'
    },
    {
      title: 'Backup Status',
      value: '100',
      unit: '%',
      status: 'healthy',
      icon: 'Archive',
      trend: 0,
      threshold: '100%'
    },
    {
      title: 'Disk Space',
      value: '78.5',
      unit: '%',
      status: 'warning',
      icon: 'HardDrive',
      trend: 5.2,
      threshold: '85%'
    },
    {
      title: 'Memory Usage',
      value: '67.2',
      unit: '%',
      status: 'healthy',
      icon: 'Cpu',
      trend: -1.8,
      threshold: '80%'
    },
    {
      title: 'CPU Load',
      value: '45.8',
      unit: '%',
      status: 'healthy',
      icon: 'Activity',
      trend: 3.1,
      threshold: '70%'
    },
    {
      title: 'Replication Lag',
      value: '12.3',
      unit: 's',
      status: 'warning',
      icon: 'Copy',
      trend: 8.7,
      threshold: '10s'
    },
    {
      title: 'Security Events',
      value: '2',
      unit: 'today',
      status: 'critical',
      icon: 'Shield',
      trend: 100,
      threshold: '0'
    }
  ];

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Simulate alert count changes
      setCriticalAlerts(prev => Math.max(0, prev + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0)));
      setWarningAlerts(prev => Math.max(0, prev + (Math.random() > 0.6 ? (Math.random() > 0.5 ? 1 : -1) : 0)));
      setInfoAlerts(prev => Math.max(0, prev + (Math.random() > 0.5 ? (Math.random() > 0.5 ? 1 : -1) : 0)));
      
      // Simulate connection status
      setIsConnected(Math.random() > 0.05); // 95% uptime simulation
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const totalAlerts = criticalAlerts + warningAlerts + infoAlerts;

  const formatLastUpdate = (timestamp) => {
    return timestamp?.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="p-6">
        {/* Global Alert Banner */}
        {criticalAlerts > 0 && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-red-600" />
                <div>
                  <h3 className="text-sm font-semibold text-red-800">Critical Alerts Detected</h3>
                  <p className="text-sm text-red-700">
                    {criticalAlerts} critical issue{criticalAlerts !== 1 ? 's' : ''} require immediate attention
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-red-300 text-red-700 hover:bg-red-100">
                View All Alerts
              </Button>
            </div>
          </div>
        )}

        {/* Status Overview Header */}
        <div className="mb-6 bg-card border border-border rounded-lg p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Database Health Monitor</h1>
              <p className="text-muted-foreground">Real-time operational monitoring and alert management</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6 mt-4 lg:mt-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success animate-pulse' : 'bg-error'}`} />
                  <span className={`text-sm font-medium ${isConnected ? 'text-success' : 'text-error'}`}>
                    {isConnected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Last update: {formatLastUpdate(lastUpdate)}
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Alerts:</span>
                  <div className="flex items-center space-x-3">
                    <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
                      {criticalAlerts} Critical
                    </span>
                    <span className="inline-flex items-center px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full font-medium">
                      {warningAlerts} Warning
                    </span>
                    <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                      {infoAlerts} Info
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statusMetrics?.map((metric, index) => (
            <StatusCard
              key={index}
              title={metric?.title}
              value={metric?.value}
              unit={metric?.unit}
              status={metric?.status}
              icon={metric?.icon}
              trend={metric?.trend}
              threshold={metric?.threshold}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
          {/* Health Metrics Chart - 18 cols equivalent */}
          <div className="xl:col-span-3">
            <HealthMetricsChart />
          </div>
          
          {/* Alert Stream Sidebar - 6 cols equivalent */}
          <div className="xl:col-span-1">
            <div className="space-y-6">
              <AlertStream />
              
              {/* Emergency Controls - Mobile: below alerts, Desktop: below alert stream */}
              <div className="block xl:hidden">
                <EmergencyControls />
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Controls - Desktop only */}
        <div className="hidden xl:block mb-6">
          <div className="grid grid-cols-4 gap-6">
            <div className="col-span-3"></div>
            <div className="col-span-1">
              <EmergencyControls />
            </div>
          </div>
        </div>

        {/* Database Instances Grid */}
        <div className="mb-6">
          <DatabaseInstancesGrid />
        </div>

        {/* Footer Status Bar */}
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>System Status: {isConnected ? 'Operational' : 'Degraded'}</span>
              <span>•</span>
              <span>Total Alerts: {totalAlerts}</span>
              <span>•</span>
              <span>Monitoring: 6 databases</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" iconName="HelpCircle">
                Help
              </Button>
              <Button variant="ghost" size="sm" iconName="Settings">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseHealthMonitor;