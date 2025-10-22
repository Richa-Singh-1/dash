import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Icon from '../../components/AppIcon';
import SlowQueriesTable from './SlowQueriesTable';
import DerivedViewsTable from './DerivedViewsTable';
import UsageBreakdownCharts from './UsageBreakdownCharts';

const DatabaseMonitoring = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('slow-queries');
  const [selectedDatabase, setSelectedDatabase] = useState('all');
  const [timeRange, setTimeRange] = useState('24h');

  // Database options
  const databaseOptions = [
    { value: 'all', label: 'All Databases' },
    { value: 'prod-main', label: 'Production Main' },
    { value: 'prod-analytics', label: 'Production Analytics' },
    { value: 'staging', label: 'Staging Environment' },
    { value: 'dev', label: 'Development' }
  ];

  const timeRangeOptions = [
    { value: '1h', label: 'Last hour' },
    { value: '6h', label: 'Last 6 hours' },
    { value: '24h', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' }
  ];

  // Top 20 Slow Queries Data
  const slowQueriesData = [
    {
      id: 1,
      queryName: 'user_profile_join',
      queryCode: 'SELECT u.*, p.* FROM users u JOIN profiles p ON u.id = p.user_id WHERE u.created_at > ? ORDER BY u.created_at DESC LIMIT 100',
      database: 'prod-main',
      avgDuration: 15420,
      maxDuration: 28500,
      executions: 1247,
      lastExecution: '2025-10-22T06:30:15Z',
      impact: 'high'
    },
    {
      id: 2,
      queryName: 'inventory_update_batch',
      queryCode: 'UPDATE inventory SET quantity = quantity - ? WHERE product_id IN (SELECT id FROM products WHERE category = ? AND active = 1)',
      database: 'prod-main',
      avgDuration: 8950,
      maxDuration: 15200,
      executions: 892,
      lastExecution: '2025-10-22T06:28:45Z',
      impact: 'medium'
    },
    {
      id: 3,
      queryName: 'order_analytics_summary',
      queryCode: 'SELECT COUNT(*) as total_orders, SUM(total_amount) as revenue FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id WHERE o.status = ? AND DATE(o.created_at) >= ?',
      database: 'prod-analytics',
      avgDuration: 6780,
      maxDuration: 12300,
      executions: 2156,
      lastExecution: '2025-10-22T06:32:10Z',
      impact: 'medium'
    },
    {
      id: 4,
      queryName: 'log_cleanup_daily',
      queryCode: 'DELETE FROM system_logs WHERE created_at < DATE_SUB(NOW(), INTERVAL 30 DAY) AND log_level NOT IN (\'ERROR\', \'CRITICAL\')',
      database: 'prod-main',
      avgDuration: 5420,
      maxDuration: 9800,
      executions: 24,
      lastExecution: '2025-10-22T06:00:00Z',
      impact: 'low'
    },
    {
      id: 5,
      queryName: 'transaction_report',
      queryCode: 'SELECT DATE(created_at) as date, COUNT(*) as count, SUM(amount) as total FROM transactions WHERE amount > ? AND created_at >= CURDATE() - INTERVAL 7 DAY GROUP BY DATE(created_at)',
      database: 'prod-analytics',
      avgDuration: 4890,
      maxDuration: 8100,
      executions: 567,
      lastExecution: '2025-10-22T06:31:30Z',
      impact: 'low'
    }
    // ... Continue with more slow queries to reach top 20
  ];

  // Derived Views Data
  const derivedViewsData = [
    {
      id: 1,
      viewName: 'user_activity_summary',
      path: '/api/views/user-activity',
      link: 'https://dashboard.example.com/views/user-activity',
      description: 'Aggregated user activity metrics including login frequency, page views, and session duration',
      database: 'prod-analytics',
      lastUpdated: '2025-10-22T06:25:00Z',
      rowCount: 45672,
      dependencies: ['users', 'sessions', 'page_views']
    },
    {
      id: 2,
      viewName: 'sales_performance_view',
      path: '/api/views/sales-performance',
      link: 'https://dashboard.example.com/views/sales-performance',
      description: 'Sales performance metrics by region, product category, and time period',
      database: 'prod-analytics',
      lastUpdated: '2025-10-22T06:20:00Z',
      rowCount: 12389,
      dependencies: ['orders', 'products', 'customers', 'regions']
    },
    {
      id: 3,
      viewName: 'inventory_health_check',
      path: '/api/views/inventory-health',
      link: 'https://dashboard.example.com/views/inventory-health',
      description: 'Current inventory levels, low stock alerts, and reorder recommendations',
      database: 'prod-main',
      lastUpdated: '2025-10-22T06:30:00Z',
      rowCount: 8945,
      dependencies: ['inventory', 'products', 'suppliers']
    },
    {
      id: 4,
      viewName: 'customer_lifecycle_view',
      path: '/api/views/customer-lifecycle',
      link: 'https://dashboard.example.com/views/customer-lifecycle',
      description: 'Customer journey analysis from registration to conversion and retention',
      database: 'prod-analytics',
      lastUpdated: '2025-10-22T06:15:00Z',
      rowCount: 23456,
      dependencies: ['customers', 'orders', 'sessions', 'events']
    },
    {
      id: 5,
      viewName: 'system_health_metrics',
      path: '/api/views/system-health',
      link: 'https://dashboard.example.com/views/system-health',
      description: 'System performance indicators, error rates, and resource utilization',
      database: 'prod-main',
      lastUpdated: '2025-10-22T06:32:00Z',
      rowCount: 5678,
      dependencies: ['system_logs', 'performance_metrics', 'resource_usage']
    }
  ];

  // Usage Breakdown Data for Charts
  const usageBreakdownData = {
    topElementsByUsage: [
      { name: 'User Login API', usage: 45672, percentage: 18.5, category: 'Authentication' },
      { name: 'Product Search', usage: 38945, percentage: 15.8, category: 'Search' },
      { name: 'Order Processing', usage: 32145, percentage: 13.1, category: 'Commerce' },
      { name: 'Dashboard Analytics', usage: 28956, percentage: 11.7, category: 'Analytics' },
      { name: 'User Profile Updates', usage: 25874, percentage: 10.5, category: 'User Management' },
      { name: 'Inventory Checks', usage: 23456, percentage: 9.5, category: 'Inventory' },
      { name: 'Payment Processing', usage: 19874, percentage: 8.1, category: 'Commerce' },
      { name: 'Notification System', usage: 15632, percentage: 6.3, category: 'Communication' },
      { name: 'Report Generation', usage: 12456, percentage: 5.1, category: 'Reporting' },
      { name: 'Data Backup', usage: 3456, percentage: 1.4, category: 'System' }
    ],
    categoryBreakdown: [
      { category: 'Authentication', usage: 52000, percentage: 21.0 },
      { category: 'Commerce', usage: 48000, percentage: 19.4 },
      { category: 'Analytics', usage: 35000, percentage: 14.2 },
      { category: 'Search', usage: 39000, percentage: 15.8 },
      { category: 'User Management', usage: 28000, percentage: 11.3 },
      { category: 'Inventory', usage: 25000, percentage: 10.1 },
      { category: 'Communication', usage: 16000, percentage: 6.5 },
      { category: 'Reporting', usage: 13000, percentage: 5.3 },
      { category: 'System', usage: 4000, percentage: 1.6 }
    ]
  };

  const tabs = [
    {
      id: 'slow-queries',
      label: 'Slow Queries',
      icon: 'Clock',
      description: 'Top 20 slowest database queries'
    },
    {
      id: 'derived-views',
      label: 'Derived Views',
      icon: 'Eye',
      description: 'Database views and their metadata'
    },
    {
      id: 'usage-breakdown',
      label: 'Usage Analytics',
      icon: 'BarChart3',
      description: 'Usage breakdown and analytics'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Database Monitoring</h1>
              <p className="text-muted-foreground">
                Monitor slow queries, derived views, and usage analytics across your databases
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Back
            </Button>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select
              label="Database"
              options={databaseOptions}
              value={selectedDatabase}
              onChange={setSelectedDatabase}
              placeholder="Select Database"
            />

            <Select
              label="Time Range"
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              placeholder="Select Range"
            />

            <div className="flex items-end">
              <Button
                variant="outline"
                iconName="RefreshCw"
                iconPosition="left"
                onClick={() => window.location?.reload()}
              >
                Refresh Data
              </Button>
            </div>

            <div className="flex items-end">
              <Button
                variant="primary"
                iconName="Download"
                iconPosition="left"
                onClick={() => alert('Export functionality would be implemented here')}
              >
                Export Data
              </Button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-medium transition-smooth ${
                  activeTab === tab?.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
          
          {/* Tab Description */}
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              {tabs?.find(tab => tab?.id === activeTab)?.description}
            </p>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {activeTab === 'slow-queries' && (
            <SlowQueriesTable 
              queries={slowQueriesData}
              selectedDatabase={selectedDatabase}
              timeRange={timeRange}
            />
          )}

          {activeTab === 'derived-views' && (
            <DerivedViewsTable 
              views={derivedViewsData}
              selectedDatabase={selectedDatabase}
            />
          )}

          {activeTab === 'usage-breakdown' && (
            <UsageBreakdownCharts 
              data={usageBreakdownData}
              selectedDatabase={selectedDatabase}
              timeRange={timeRange}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default DatabaseMonitoring;