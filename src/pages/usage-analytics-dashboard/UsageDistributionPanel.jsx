import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../components/AppIcon';

const UsageDistributionPanel = () => {
  const distributionData = [
    { name: 'Web Applications', value: 45.2, color: '#2563EB', connections: 1284 },
    { name: 'Mobile APIs', value: 28.7, color: '#059669', connections: 815 },
    { name: 'Analytics Services', value: 15.8, color: '#D97706', connections: 449 },
    { name: 'Background Jobs', value: 7.3, color: '#DC2626', connections: 207 },
    { name: 'Admin Tools', value: 3.0, color: '#7C3AED', connections: 85 }
  ];

  const trendingMetrics = [
    {
      id: 1,
      metric: 'Query Response Time',
      value: '245ms',
      change: '-12.3%',
      changeType: 'improvement',
      icon: 'Clock'
    },
    {
      id: 2,
      metric: 'Connection Pool Usage',
      value: '78.4%',
      change: '+5.7%',
      changeType: 'increase',
      icon: 'Activity'
    },
    {
      id: 3,
      metric: 'Data Throughput',
      value: '1.2 GB/s',
      change: '+18.9%',
      changeType: 'increase',
      icon: 'Zap'
    },
    {
      id: 4,
      metric: 'Error Rate',
      value: '0.03%',
      change: '-45.2%',
      changeType: 'improvement',
      icon: 'AlertTriangle'
    },
    {
      id: 5,
      metric: 'Cache Hit Ratio',
      value: '94.7%',
      change: '+2.1%',
      changeType: 'improvement',
      icon: 'Database'
    }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="font-medium text-foreground">{data?.name}</p>
          <p className="text-sm text-muted-foreground">
            {data?.value}% ({data?.connections} connections)
          </p>
        </div>
      );
    }
    return null;
  };

  const getChangeColor = (changeType) => {
    switch (changeType) {
      case 'improvement':
        return 'text-success';
      case 'increase':
        return 'text-primary';
      default:
        return 'text-error';
    }
  };

  const getChangeIcon = (changeType) => {
    switch (changeType) {
      case 'improvement':
        return 'TrendingUp';
      case 'increase':
        return 'ArrowUp';
      default:
        return 'TrendingDown';
    }
  };

  return (
    <div className="space-y-6">
      {/* Usage Distribution Chart */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">Usage Distribution</h3>
          <p className="text-sm text-muted-foreground">By application type</p>
        </div>

        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {distributionData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {distributionData?.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                />
                <span className="text-sm font-medium text-foreground">{item?.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-foreground">{item?.value}%</span>
                <p className="text-xs text-muted-foreground">{item?.connections} conn.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Trending Metrics */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">Trending Metrics</h3>
          <p className="text-sm text-muted-foreground">Performance indicators</p>
        </div>

        <div className="space-y-4">
          {trendingMetrics?.map((metric) => (
            <div key={metric?.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-smooth">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  <Icon name={metric?.icon} size={16} color="var(--color-primary)" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{metric?.metric}</p>
                  <p className="text-lg font-bold text-foreground">{metric?.value}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon 
                  name={getChangeIcon(metric?.changeType)} 
                  size={14} 
                  className={getChangeColor(metric?.changeType)} 
                />
                <span className={`text-sm font-medium ${getChangeColor(metric?.changeType)}`}>
                  {metric?.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UsageDistributionPanel;