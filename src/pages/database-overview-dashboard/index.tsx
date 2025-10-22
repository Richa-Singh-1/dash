import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import GlobalControls from './GlobalControls';
import KPICard from './KPICards';
import PerformanceChart from './PerformanceChart';
import AlertFeed from './AlertFeed';
import DatabaseHealthStatus from './DatabaseHealthStatus';
import DatabaseSummaryTable from './DatabaseSummaryTable';

const DatabaseOverviewDashboard = () => {
  const navigate = useNavigate();
  const [selectedDatabase, setSelectedDatabase] = useState('all');
  const [timeRange, setTimeRange] = useState('1h');
  const [autoRefresh, setAutoRefresh] = useState('1m');
  const [theme, setTheme] = useState('light');

  // KPI Data
  const kpiData = [
    {
      title: 'Total Databases',
      value: '5',
      unit: 'active',
      change: '+1',
      changeType: 'positive',
      icon: 'Database',
      status: 'healthy',
      description: 'Monitored database instances'
    },
    {
      title: 'Active Connections',
      value: '500',
      unit: 'connections',
      change: '+12%',
      changeType: 'positive',
      icon: 'Users',
      status: 'healthy',
      description: 'Current database connections'
    },
    {
      title: 'Query Throughput',
      value: '2,635',
      unit: 'req/s',
      change: '-5%',
      changeType: 'negative',
      icon: 'Activity',
      status: 'warning',
      description: 'Queries processed per second'
    },
    {
      title: 'Avg Response Time',
      value: '24',
      unit: 'ms',
      change: '+8%',
      changeType: 'negative',
      icon: 'Clock',
      status: 'warning',
      description: 'Average query response time'
    },
    {
      title: 'Error Rate',
      value: '0.12',
      unit: '%',
      change: '-0.05%',
      changeType: 'positive',
      icon: 'AlertTriangle',
      status: 'healthy',
      description: 'Database error percentage'
    },
    {
      title: 'Resource Utilization',
      value: '68',
      unit: '%',
      change: '+3%',
      changeType: 'negative',
      icon: 'Cpu',
      status: 'healthy',
      description: 'Overall system resource usage'
    }
  ];

  useEffect(() => {
    // Auto-refresh functionality
    if (autoRefresh !== 'off') {
      const interval = setInterval(() => {
        // Simulate data refresh
        console.log('Refreshing dashboard data...');
      }, autoRefresh === '30s' ? 30000 : autoRefresh === '1m' ? 60000 : 300000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  useEffect(() => {
    // Apply theme changes
    if (theme === 'dark') {
      document.documentElement?.classList?.add('dark');
    } else {
      document.documentElement?.classList?.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8">
        {/* Global Controls */}
        <GlobalControls
          selectedDatabase={selectedDatabase}
          setSelectedDatabase={setSelectedDatabase}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
          autoRefresh={autoRefresh}
          setAutoRefresh={setAutoRefresh}
          theme={theme}
          setTheme={setTheme}
        />

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {kpiData?.map((kpi, index) => (
            <KPICard
              key={index}
              title={kpi?.title}
              value={kpi?.value}
              unit={kpi?.unit}
              change={kpi?.change}
              changeType={kpi?.changeType}
              icon={kpi?.icon}
              status={kpi?.status}
              description={kpi?.description}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          {/* Performance Chart - Takes 2 columns on xl screens */}
          <div className="xl:col-span-2">
            <PerformanceChart
              selectedDatabases={selectedDatabase}
              timeRange={timeRange}
              data={[]} // Add missing required data prop
            />
          </div>

          {/* Right Sidebar - Takes 1 column on xl screens */}
          <div className="space-y-6">
            <AlertFeed />
            <DatabaseHealthStatus />
          </div>
        </div>

        {/* Database Summary Table */}
        <DatabaseSummaryTable />

        {/* Quick Navigation */}
        <div className="mt-8 bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Navigation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/query-performance-analysis')}
              className="flex items-center space-x-3 p-4 bg-muted hover:bg-muted/80 rounded-lg transition-smooth text-left"
            >
              <div className="p-2 bg-primary/10 rounded-lg">
                <div className="w-5 h-5 bg-primary rounded" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Query Analysis</h4>
                <p className="text-sm text-muted-foreground">Optimize query performance</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/usage-analytics-dashboard')}
              className="flex items-center space-x-3 p-4 bg-muted hover:bg-muted/80 rounded-lg transition-smooth text-left"
            >
              <div className="p-2 bg-success/10 rounded-lg">
                <div className="w-5 h-5 bg-success rounded" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Usage Analytics</h4>
                <p className="text-sm text-muted-foreground">Track database utilization</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/database-health-monitor')}
              className="flex items-center space-x-3 p-4 bg-muted hover:bg-muted/80 rounded-lg transition-smooth text-left"
            >
              <div className="p-2 bg-warning/10 rounded-lg">
                <div className="w-5 h-5 bg-warning rounded" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Health Monitor</h4>
                <p className="text-sm text-muted-foreground">Real-time system health</p>
              </div>
            </button>

            <button
              onClick={() => window.open('/reports', '_blank')}
              className="flex items-center space-x-3 p-4 bg-muted hover:bg-muted/80 rounded-lg transition-smooth text-left"
            >
              <div className="p-2 bg-accent/10 rounded-lg">
                <div className="w-5 h-5 bg-accent rounded" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Reports</h4>
                <p className="text-sm text-muted-foreground">Generate detailed reports</p>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DatabaseOverviewDashboard;