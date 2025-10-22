import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricsStrip from './MetricsStrip';
import FilterControls from './FilterControls';
import QueryVolumeChart from './QueryVolumeChart';
import SlowQueriesLeaderboard from './SlowQueriesLeaderboard';
import QueryAnalysisGrid from './QueryAnalysisGrid';

const QueryPerformanceAnalysis = () => {
  const [selectedDatabase, setSelectedDatabase] = useState('all');
  const [queryTypeFilter, setQueryTypeFilter] = useState('all');
  const [executionTimeRange, setExecutionTimeRange] = useState('1h');
  const [comparisonMode, setComparisonMode] = useState(false);
  const [activeTab, setActiveTab] = useState('metrics');

  // Mock data for metrics
  const metricsData = [
    {
      title: 'Slowest Query Time',
      value: 15420,
      formatter: (val) => `${(val / 1000)?.toFixed(2)}s`,
      subtitle: 'Maximum execution time',
      icon: 'Clock',
      iconColor: 'white',
      bgColor: 'bg-error',
      change: 23.5
    },
    {
      title: 'Average Duration',
      value: 847,
      formatter: (val) => `${val}ms`,
      subtitle: 'Across all queries',
      icon: 'Timer',
      iconColor: 'white',
      bgColor: 'bg-warning',
      change: -12.3
    },
    {
      title: 'Query Volume',
      value: 45672,
      formatter: (val) => val?.toLocaleString(),
      subtitle: 'Total executions',
      icon: 'BarChart3',
      iconColor: 'white',
      bgColor: 'bg-primary',
      change: 8.7
    },
    {
      title: 'Cache Hit Ratio',
      value: 87.4,
      formatter: (val) => `${val}%`,
      subtitle: 'Query cache efficiency',
      icon: 'Zap',
      iconColor: 'white',
      bgColor: 'bg-success',
      change: 2.1
    }
  ];

  // Mock data for query volume chart
  const chartData = [
    { time: '00:00', volume: 1200, responseTime: 450 },
    { time: '02:00', volume: 980, responseTime: 380 },
    { time: '04:00', volume: 750, responseTime: 320 },
    { time: '06:00', volume: 1450, responseTime: 520 },
    { time: '08:00', volume: 2100, responseTime: 680 },
    { time: '10:00', volume: 2800, responseTime: 890 },
    { time: '12:00', volume: 3200, responseTime: 1200 },
    { time: '14:00', volume: 2950, responseTime: 950 },
    { time: '16:00', volume: 3100, responseTime: 1100 },
    { time: '18:00', volume: 2400, responseTime: 750 },
    { time: '20:00', volume: 1800, responseTime: 580 },
    { time: '22:00', volume: 1350, responseTime: 420 }
  ];

  // Mock data for slow queries
  const slowQueriesData = [
    {
      id: 'q1',
      statement: 'SELECT u.*, p.* FROM users u JOIN profiles p ON u.id = p.user_id WHERE u.created_at > ?',
      database: 'prod-main',
      avgDuration: 15420,
      executions: 1247,
      cpuUsage: 85,
      memoryUsage: 245,
      optimizationScore: 32,
      recommendation: `Add composite index on (users.created_at, users.id) to improve JOIN performance and reduce execution time by ~60%.`
    },
    {
      id: 'q2',
      statement: 'UPDATE inventory SET quantity = quantity - ? WHERE product_id IN (SELECT id FROM products WHERE category = ?)',
      database: 'prod-main',
      avgDuration: 8950,
      executions: 892,
      cpuUsage: 72,
      memoryUsage: 189,
      optimizationScore: 45,
      recommendation: `Consider using EXISTS instead of IN subquery and add index on products.category for better performance.`
    },
    {
      id: 'q3',
      statement: 'SELECT COUNT(*) FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id WHERE o.status = ?',
      database: 'prod-analytics',
      avgDuration: 6780,
      executions: 2156,
      cpuUsage: 68,
      memoryUsage: 156,
      optimizationScore: 58,
      recommendation: `Add covering index on orders.status including id column to avoid table lookups.`
    },
    {
      id: 'q4',
      statement: 'DELETE FROM logs WHERE created_at < DATE_SUB(NOW(), INTERVAL 30 DAY)',
      database: 'prod-main',
      avgDuration: 5420,
      executions: 24,
      cpuUsage: 45,
      memoryUsage: 98,
      optimizationScore: 71,
      recommendation: `Consider partitioning logs table by date for more efficient deletion operations.`
    },
    {
      id: 'q5',
      statement: 'SELECT * FROM transactions WHERE amount > ? AND DATE(created_at) = CURDATE()',
      database: 'prod-analytics',
      avgDuration: 4890,
      executions: 567,
      cpuUsage: 52,
      memoryUsage: 134,
      optimizationScore: 63,
      recommendation: `Replace DATE(created_at) function with range comparison using created_at >= ? AND created_at < ?.`
    }
  ];

  // Mock data for detailed query analysis
  const detailedQueriesData = [
    {
      id: 'dq1',
      statement: 'SELECT u.username, u.email, p.first_name, p.last_name FROM users u JOIN profiles p ON u.id = p.user_id WHERE u.created_at > ?',
      database: 'prod-main',
      queryType: 'SELECT',
      executions: 15420,
      avgDuration: 1250,
      cpuUsage: 75,
      memoryUsage: 189,
      optimizationScore: 68
    },
    {
      id: 'dq2',
      statement: 'INSERT INTO audit_logs (user_id, action, timestamp, details) VALUES (?, ?, NOW(), ?)',
      database: 'prod-main',
      queryType: 'INSERT',
      executions: 8950,
      avgDuration: 45,
      cpuUsage: 12,
      memoryUsage: 23,
      optimizationScore: 92
    },
    {
      id: 'dq3',
      statement: 'UPDATE user_sessions SET last_activity = NOW() WHERE session_id = ? AND user_id = ?',
      database: 'prod-main',
      queryType: 'UPDATE',
      executions: 12340,
      avgDuration: 78,
      cpuUsage: 18,
      memoryUsage: 34,
      optimizationScore: 85
    },
    {
      id: 'dq4',
      statement: 'SELECT o.id, o.total, c.name FROM orders o JOIN customers c ON o.customer_id = c.id WHERE o.status = ? ORDER BY o.created_at DESC LIMIT 100',
      database: 'prod-analytics',
      queryType: 'SELECT',
      executions: 6780,
      avgDuration: 890,
      cpuUsage: 45,
      memoryUsage: 156,
      optimizationScore: 72
    },
    {
      id: 'dq5',
      statement: 'DELETE FROM temp_calculations WHERE created_at < DATE_SUB(NOW(), INTERVAL 1 HOUR)',
      database: 'staging',
      queryType: 'DELETE',
      executions: 144,
      avgDuration: 2340,
      cpuUsage: 38,
      memoryUsage: 89,
      optimizationScore: 76
    },
    {
      id: 'dq6',
      statement: 'SELECT product_id, SUM(quantity) as total_sold FROM order_items WHERE created_at >= ? GROUP BY product_id ORDER BY total_sold DESC',
      database: 'prod-analytics',
      queryType: 'SELECT',
      executions: 2890,
      avgDuration: 1560,
      cpuUsage: 62,
      memoryUsage: 234,
      optimizationScore: 58
    },
    {
      id: 'dq7',
      statement: 'INSERT INTO notifications (user_id, type, message, created_at) SELECT user_id, ?, ?, NOW() FROM subscriptions WHERE active = 1',
      database: 'prod-main',
      queryType: 'INSERT',
      executions: 456,
      avgDuration: 450,
      cpuUsage: 28,
      memoryUsage: 67,
      optimizationScore: 81
    },
    {
      id: 'dq8',
      statement: 'UPDATE products SET stock_count = stock_count - ? WHERE id = ? AND stock_count >= ?',
      database: 'prod-main',
      queryType: 'UPDATE',
      executions: 5670,
      avgDuration: 125,
      cpuUsage: 22,
      memoryUsage: 45,
      optimizationScore: 88
    }
  ];

  const handleDataPointClick = (data) => {
    console.log('Chart data point clicked:', data);
    // Implement drill-down functionality
  };

  const handleViewQueryDetails = (query) => {
    console.log('View query details:', query);
    // Implement query details modal or navigation
  };

  const handleViewQueryPlan = (query) => {
    console.log('View query plan:', query);
    // Implement query plan viewer
  };

  const handleOptimizeQuery = (query) => {
    console.log('Optimize query:', query);
    // Implement query optimization suggestions
  };

  // Mock data for metrics
 useEffect(() => {
    console.log('detailedQueriesData (QueryPerformanceAnalysis):', detailedQueriesData);
  }, [detailedQueriesData]);

  const handleRefresh = () => {
    console.log('Refreshing data...');
    // Implement data refresh logic
  };

  const handleComparisonModeToggle = () => {
    setComparisonMode(!comparisonMode);
  };

  // Mobile tab navigation
  const tabItems = [
    { id: 'metrics', label: 'Metrics', icon: 'BarChart3' },
    { id: 'charts', label: 'Charts', icon: 'TrendingUp' },
    { id: 'queries', label: 'Queries', icon: 'Search' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Query Performance Analysis</h1>
          <p className="text-muted-foreground">
            Identify optimization opportunities and troubleshoot performance bottlenecks through detailed query execution analytics
          </p>
        </div>

        {/* Filter Controls */}
        <FilterControls
          selectedDatabase={selectedDatabase}
          onDatabaseChange={setSelectedDatabase}
          queryTypeFilter={queryTypeFilter}
          onQueryTypeChange={setQueryTypeFilter}
          executionTimeRange={executionTimeRange}
          onExecutionTimeChange={setExecutionTimeRange}
          comparisonMode={comparisonMode}
          onComparisonModeToggle={handleComparisonModeToggle}
          onRefresh={handleRefresh}
        />

        {/* Mobile Tab Navigation */}
        <div className="md:hidden mb-6">
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            {tabItems?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-smooth ${
                  activeTab === tab?.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className=" md:block">
          {/* Metrics Strip */}
          <MetricsStrip metrics={metricsData} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-6 mb-8">
            {/* Query Volume Chart - 8 columns */}
            <div className="col-span-12 lg:col-span-8">
              <QueryVolumeChart 
                data={chartData} 
                onDataPointClick={handleDataPointClick}
              />
            </div>

            {/* Slow Queries Leaderboard - 4 columns */}
            <div className="col-span-12 lg:col-span-4">
              <SlowQueriesLeaderboard 
                queries={slowQueriesData}
                onViewDetails={handleViewQueryDetails}
              />
            </div>
          </div>

          {/* Full Width Query Analysis Grid */}
          <QueryAnalysisGrid
            queries={detailedQueriesData}
            onViewPlan={handleViewQueryPlan}
            onOptimize={handleOptimizeQuery}
          />
        </div>

        {/* Mobile Tabbed Content */}
        <div className="md:hidden">
          {activeTab === 'metrics' && (
            <div className="space-y-6">
              <MetricsStrip metrics={metricsData} />
            </div>
          )}

          {activeTab === 'charts' && (
            <div className="space-y-6">
              <QueryVolumeChart 
                data={chartData} 
                onDataPointClick={handleDataPointClick}
              />
              <SlowQueriesLeaderboard 
                queries={slowQueriesData}
                onViewDetails={handleViewQueryDetails}
              />
            </div>
          )}

          {activeTab === 'queries' && (
            <QueryAnalysisGrid
              queries={detailedQueriesData}
              onViewPlan={handleViewQueryPlan}
              onOptimize={handleOptimizeQuery}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default QueryPerformanceAnalysis;