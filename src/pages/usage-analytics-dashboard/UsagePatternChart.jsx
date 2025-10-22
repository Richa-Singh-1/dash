import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UsagePatternChart = () => {
  const [selectedMetrics, setSelectedMetrics] = useState({
    connections: true,
    queries: true,
    dataTransfer: true,
    cpuUsage: false
  });

  const [timeGranularity, setTimeGranularity] = useState('hourly');

  const chartData = [
    {
      time: '00:00',
      connections: 245,
      queries: 1200,
      dataTransfer: 45.2,
      cpuUsage: 23.5
    },
    {
      time: '04:00',
      connections: 189,
      queries: 890,
      dataTransfer: 32.1,
      cpuUsage: 18.2
    },
    {
      time: '08:00',
      connections: 1847,
      queries: 8950,
      dataTransfer: 234.7,
      cpuUsage: 67.8
    },
    {
      time: '12:00',
      connections: 2341,
      queries: 12400,
      dataTransfer: 389.5,
      cpuUsage: 78.9
    },
    {
      time: '16:00',
      connections: 2847,
      queries: 15200,
      dataTransfer: 456.8,
      cpuUsage: 84.2
    },
    {
      time: '20:00',
      connections: 1923,
      queries: 9800,
      dataTransfer: 298.3,
      cpuUsage: 62.1
    }
  ];

  const metricConfig = {
    connections: {
      color: '#2563EB',
      name: 'Active Connections',
      unit: ''
    },
    queries: {
      color: '#059669',
      name: 'Queries/Hour',
      unit: ''
    },
    dataTransfer: {
      color: '#D97706',
      name: 'Data Transfer (GB)',
      unit: 'GB'
    },
    cpuUsage: {
      color: '#DC2626',
      name: 'CPU Usage (%)',
      unit: '%'
    }
  };

  const toggleMetric = (metric) => {
    setSelectedMetrics(prev => ({
      ...prev,
      [metric]: !prev?.[metric]
    }));
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-elevation-2">
          <p className="font-medium text-foreground mb-2">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm text-muted-foreground">{entry?.name}:</span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {entry?.value?.toLocaleString()} {metricConfig?.[entry?.dataKey]?.unit}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Database Usage Patterns</h3>
          <p className="text-sm text-muted-foreground">Real-time usage metrics over time</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Button
              variant={timeGranularity === 'hourly' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeGranularity('hourly')}
            >
              Hourly
            </Button>
            <Button
              variant={timeGranularity === 'daily' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeGranularity('daily')}
            >
              Daily
            </Button>
            <Button
              variant={timeGranularity === 'weekly' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeGranularity('weekly')}
            >
              Weekly
            </Button>
          </div>
          
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
        </div>
      </div>
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-4">
          {Object.entries(metricConfig)?.map(([key, config]) => (
            <button
              key={key}
              onClick={() => toggleMetric(key)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-smooth ${
                selectedMetrics?.[key]
                  ? 'bg-primary/10 border-primary text-primary' :'bg-muted border-border text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: config?.color }}
              />
              <span className="text-sm font-medium">{config?.name}</span>
              {selectedMetrics?.[key] && (
                <Icon name="Check" size={14} />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              {Object.entries(metricConfig)?.map(([key, config]) => (
                <linearGradient key={key} id={`gradient-${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={config?.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={config?.color} stopOpacity={0.05}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {Object.entries(selectedMetrics)?.map(([key, isSelected]) => {
              if (!isSelected) return null;
              const config = metricConfig?.[key];
              return (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={config?.color}
                  strokeWidth={2}
                  fill={`url(#gradient-${key})`}
                  name={config?.name}
                />
              );
            })}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UsagePatternChart;