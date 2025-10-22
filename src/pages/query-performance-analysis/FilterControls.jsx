import React from 'react';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const FilterControls = ({ 
  selectedDatabase, 
  onDatabaseChange, 
  queryTypeFilter, 
  onQueryTypeChange,
  executionTimeRange,
  onExecutionTimeChange,
  comparisonMode,
  onComparisonModeToggle,
  onRefresh 
}) => {
  const databaseOptions = [
    { value: 'all', label: 'All Databases' },
    { value: 'prod-main', label: 'Production Main' },
    { value: 'prod-analytics', label: 'Production Analytics' },
    { value: 'staging', label: 'Staging Environment' },
    { value: 'dev', label: 'Development' },
    { value: 'reporting', label: 'Reporting DB' }
  ];

  const queryTypeOptions = [
    { value: 'all', label: 'All Query Types' },
    { value: 'SELECT', label: 'SELECT Queries' },
    { value: 'INSERT', label: 'INSERT Queries' },
    { value: 'UPDATE', label: 'UPDATE Queries' },
    { value: 'DELETE', label: 'DELETE Queries' },
    { value: 'CREATE', label: 'CREATE Queries' },
    { value: 'DROP', label: 'DROP Queries' }
  ];

  const timeRangeOptions = [
    { value: '15m', label: 'Last 15 minutes' },
    { value: '1h', label: 'Last hour' },
    { value: '6h', label: 'Last 6 hours' },
    { value: '24h', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Select
            label="Database"
            options={databaseOptions}
            value={selectedDatabase}
            onChange={onDatabaseChange}
            className="w-full sm:w-48"
          />
          
          <Select
            label="Query Type"
            options={queryTypeOptions}
            value={queryTypeFilter}
            onChange={onQueryTypeChange}
            className="w-full sm:w-48"
          />
          
          <Select
            label="Time Range"
            options={timeRangeOptions}
            value={executionTimeRange}
            onChange={onExecutionTimeChange}
            className="w-full sm:w-48"
          />
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button
              variant={comparisonMode ? "default" : "outline"}
              size="sm"
              iconName="GitCompare"
              onClick={onComparisonModeToggle}
            >
              Compare Periods
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              onClick={onRefresh}
            >
              Refresh
            </Button>
          </div>

          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
      {comparisonMode && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span className="text-sm text-muted-foreground">Current Period</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary rounded"></div>
              <span className="text-sm text-muted-foreground">Previous Period</span>
            </div>
            <Button variant="ghost" size="sm" iconName="Settings">
              Configure Comparison
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;