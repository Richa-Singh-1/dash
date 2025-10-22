import React from 'react';
import Icon from '../../components/AppIcon';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';

const GlobalControls = ({ 
  selectedDatabase, 
  setSelectedDatabase, 
  timeRange, 
  setTimeRange, 
  autoRefresh, 
  setAutoRefresh, 
  theme, 
  setTheme 
}) => {
  const databaseOptions = [
    { value: 'all', label: 'All Databases' },
    { value: 'prod-main', label: 'Production Main' },
    { value: 'prod-analytics', label: 'Production Analytics' },
    { value: 'staging', label: 'Staging Environment' },
    { value: 'dev', label: 'Development' },
    { value: 'backup', label: 'Backup Server' }
  ];

  const timeRangeOptions = [
    { value: '15m', label: 'Last 15 minutes' },
    { value: '1h', label: 'Last hour' },
    { value: '6h', label: 'Last 6 hours' },
    { value: '24h', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' }
  ];

  const autoRefreshOptions = [
    { value: 'off', label: 'Off' },
    { value: '30s', label: '30 seconds' },
    { value: '1m', label: '1 minute' },
    { value: '5m', label: '5 minutes' }
  ];

  const themeOptions = [
    { value: 'light', label: 'Light Theme' },
    { value: 'dark', label: 'Dark Theme' },
    { value: 'auto', label: 'Auto' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Database Selection */}
        <div className="lg:col-span-2">
          <Select
            label="Database"
            options={databaseOptions}
            value={selectedDatabase}
            onChange={setSelectedDatabase}
            placeholder="Select Database"
          />
        </div>

        {/* Time Range */}
        <div>
          <Select
            label="Time Range"
            options={timeRangeOptions}
            value={timeRange}
            onChange={setTimeRange}
            placeholder="Select Range"
          />
        </div>

        {/* Auto Refresh */}
        <div>
          <Select
            label="Auto Refresh"
            options={autoRefreshOptions}
            value={autoRefresh}
            onChange={setAutoRefresh}
            placeholder="Refresh Rate"
          />
        </div>

        {/* Theme Selector */}
        {/* <div>
          <Select
            label="Theme"
            options={themeOptions}
            value={theme}
            onChange={setTheme}
            placeholder="Select Theme"
          />
        </div> */}

        {/* Action Buttons */}
        <div className="flex items-end space-x-2">
          <Button
            variant="outline"
            size="default"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={() => window.location?.reload()}
            title="Refresh Dashboard"
            className="ml-auto"
          >
            Refresh
          </Button>
        </div>
      </div>
      {/* Status Indicators */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Connected to Splunk</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Last updated: {new Date()?.toLocaleTimeString()}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Database" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              5 databases monitored
            </span>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default GlobalControls;