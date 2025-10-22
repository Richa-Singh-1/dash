import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const HealthMetricsChart = () => {
  const [selectedMetrics, setSelectedMetrics] = useState(['cpu', 'memory', 'connections']);
  const [timeRange, setTimeRange] = useState('1h');
  const [data, setData] = useState([]);

  const metricOptions = [
    { value: 'cpu', label: 'CPU Usage (%)' },
    { value: 'memory', label: 'Memory Usage (%)' },
    { value: 'connections', label: 'Active Connections' },
    { value: 'diskIO', label: 'Disk I/O (MB/s)' },
    { value: 'queryTime', label: 'Avg Query Time (ms)' },
    { value: 'replicationLag', label: 'Replication Lag (s)' }
  ];

  const timeRangeOptions = [
    { value: '15m', label: 'Last 15 minutes' },
    { value: '1h', label: 'Last hour' },
    { value: '6h', label: 'Last 6 hours' },
    { value: '24h', label: 'Last 24 hours' }
  ];

  const thresholds = {
    cpu: { warning: 70, critical: 85 },
    memory: { warning: 75, critical: 90 },
    connections: { warning: 80, critical: 95 },
    diskIO: { warning: 100, critical: 150 },
    queryTime: { warning: 1000, critical: 2000 },
    replicationLag: { warning: 30, critical: 60 }
  };

  const metricColors = {
    cpu: '#2563EB',
    memory: '#059669',
    connections: '#D97706',
    diskIO: '#DC2626',
    queryTime: '#7C3AED',
    replicationLag: '#DB2777'
  };

  useEffect(() => {
    generateMockData();
  }, [timeRange]);

  const generateMockData = () => {
    const now = new Date();
    const intervals = timeRange === '15m' ? 15 : timeRange === '1h' ? 60 : timeRange === '6h' ? 360 : 1440;
    const points = timeRange === '15m' ? 30 : timeRange === '1h' ? 60 : timeRange === '6h' ? 72 : 144;
    const intervalMs = (intervals * 60 * 1000) / points;

    const mockData = [];
    
    for (let i = points; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - (i * intervalMs));
      const dataPoint = {
        time: timestamp?.toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        timestamp: timestamp?.getTime(),
        cpu: Math.max(0, Math.min(100, 45 + Math.sin(i * 0.1) * 20 + Math.random() * 10)),
        memory: Math.max(0, Math.min(100, 65 + Math.cos(i * 0.08) * 15 + Math.random() * 8)),
        connections: Math.max(0, Math.min(100, 35 + Math.sin(i * 0.12) * 25 + Math.random() * 12)),
        diskIO: Math.max(0, 50 + Math.sin(i * 0.15) * 30 + Math.random() * 20),
        queryTime: Math.max(0, 800 + Math.sin(i * 0.09) * 400 + Math.random() * 200),
        replicationLag: Math.max(0, 15 + Math.sin(i * 0.11) * 10 + Math.random() * 8)
      };
      mockData?.push(dataPoint);
    }
    
    setData(mockData);
  };

  const handleMetricToggle = (metricValue) => {
    setSelectedMetrics(prev => {
      if (prev?.includes(metricValue)) {
        return prev?.filter(m => m !== metricValue);
      } else {
        return [...prev, metricValue];
      }
    });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${entry?.value?.toFixed(1)}${entry?.dataKey === 'cpu' || entry?.dataKey === 'memory' || entry?.dataKey === 'connections' ? '%' : entry?.dataKey === 'queryTime' ? 'ms' : entry?.dataKey === 'replicationLag' ? 's' : ' MB/s'}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const getMetricName = (key) => {
    const option = metricOptions?.find(opt => opt?.value === key);
    return option ? option?.label : key;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Health Metrics Timeline</h3>
          <p className="text-sm text-muted-foreground">Real-time monitoring with configurable thresholds and predictive indicators</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mt-4 lg:mt-0">
          <Select
            options={timeRangeOptions}
            value={timeRange}
            onChange={setTimeRange}
            className="w-40"
          />
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={generateMockData}
          >
            Refresh
          </Button>
        </div>
      </div>
      {/* Metric Selection */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Select Metrics to Display</h4>
        <div className="flex flex-wrap gap-2">
          {metricOptions?.map((metric) => (
            <Button
              key={metric?.value}
              variant={selectedMetrics?.includes(metric?.value) ? "default" : "outline"}
              size="sm"
              onClick={() => handleMetricToggle(metric?.value)}
              className="text-xs"
            >
              <div 
                className="w-3 h-3 rounded-full mr-2" 
                style={{ backgroundColor: metricColors?.[metric?.value] }}
              />
              {metric?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Chart */}
      <div className="h-96 w-full" aria-label="Database Health Metrics Chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="time" 
              stroke="#64748B"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#64748B"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {/* Threshold Lines */}
            {selectedMetrics?.map((metric) => (
              <React.Fragment key={`thresholds-${metric}`}>
                <ReferenceLine 
                  y={thresholds?.[metric]?.warning} 
                  stroke="#D97706" 
                  strokeDasharray="5 5" 
                  strokeOpacity={0.6}
                />
                <ReferenceLine 
                  y={thresholds?.[metric]?.critical} 
                  stroke="#DC2626" 
                  strokeDasharray="5 5" 
                  strokeOpacity={0.6}
                />
              </React.Fragment>
            ))}
            
            {/* Metric Lines */}
            {selectedMetrics?.map((metric) => (
              <Line
                key={metric}
                type="monotone"
                dataKey={metric}
                stroke={metricColors?.[metric]}
                strokeWidth={2}
                dot={false}
                name={getMetricName(metric)}
                connectNulls={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Legend for Threshold Lines */}
      <div className="mt-4 flex items-center justify-center space-x-6 text-xs text-muted-foreground">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-0.5 bg-warning" style={{ backgroundImage: 'repeating-linear-gradient(to right, #D97706 0, #D97706 5px, transparent 5px, transparent 10px)' }} />
          <span>Warning Threshold</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-0.5 bg-error" style={{ backgroundImage: 'repeating-linear-gradient(to right, #DC2626 0, #DC2626 5px, transparent 5px, transparent 10px)' }} />
          <span>Critical Threshold</span>
        </div>
      </div>
    </div>
  );
};

export default HealthMetricsChart;