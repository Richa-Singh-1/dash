import React, { useState } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const ControlPanel = () => {
  const [selectedDatabases, setSelectedDatabases] = useState(['prod-main', 'prod-analytics']);
  const [dateRange, setDateRange] = useState('7d');
  const [granularity, setGranularity] = useState('hourly');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const databaseOptions = [
    { value: 'prod-main', label: 'Production Main DB' },
    { value: 'prod-analytics', label: 'Production Analytics DB' },
    { value: 'staging', label: 'Staging Environment' },
    { value: 'dev', label: 'Development DB' },
    { value: 'cache', label: 'Redis Cache' },
    { value: 'backup', label: 'Backup System' }
  ];

  const dateRangeOptions = [
    { value: '1d', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const granularityOptions = [
    { value: 'hourly', label: 'Hourly' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' }
  ];

  const handleExport = (format) => {
    console.log(`Exporting data in ${format} format`);
    // Implementation would handle actual export
  };

  const handleRefresh = () => {
    console.log('Refreshing dashboard data');
    // Implementation would refresh all components
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="Database" size={20} color="var(--color-primary)" />
            <span className="text-sm font-medium text-foreground">Database Selection:</span>
          </div>
          
          <Select
            options={databaseOptions}
            value={selectedDatabases}
            onChange={setSelectedDatabases}
            multiple
            searchable
            placeholder="Select databases..."
            className="w-64"
          />
          
          <div className="flex items-center space-x-3">
            <Select
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
              placeholder="Date Range"
              className="w-40"
            />
            
            <Select
              options={granularityOptions}
              value={granularity}
              onChange={setGranularity}
              placeholder="Granularity"
              className="w-32"
            />
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-smooth ${
                autoRefresh
                  ? 'bg-success/10 border-success text-success' :'bg-muted border-border text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={autoRefresh ? "Play" : "Pause"} size={14} />
              <span className="text-sm font-medium">
                Auto-refresh: {autoRefresh ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Refresh
          </Button>

          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
            >
              Export
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            title="Dashboard Settings"
          />
        </div>
      </div>
      {/* Quick Stats Bar */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Active Databases</p>
            <p className="text-lg font-bold text-foreground">{selectedDatabases?.length}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Data Points</p>
            <p className="text-lg font-bold text-foreground">1,247</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Time Range</p>
            <p className="text-lg font-bold text-foreground">
              {dateRangeOptions?.find(opt => opt?.value === dateRange)?.label}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Last Updated</p>
            <p className="text-lg font-bold text-foreground">2 min ago</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;