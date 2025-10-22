import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data, selectedDatabases, timeRange }) => {
  const chartData = [
    { time: '00:00', prodMain: 85, prodAnalytics: 78, staging: 92, dev: 88 },
    { time: '04:00', prodMain: 82, prodAnalytics: 75, staging: 89, dev: 85 },
    { time: '08:00', prodMain: 78, prodAnalytics: 72, staging: 85, dev: 82 },
    { time: '12:00', prodMain: 75, prodAnalytics: 68, staging: 82, dev: 78 },
    { time: '16:00', prodMain: 72, prodAnalytics: 65, staging: 78, dev: 75 },
    { time: '20:00', prodMain: 76, prodAnalytics: 70, staging: 83, dev: 80 },
    { time: '23:59', prodMain: 80, prodAnalytics: 74, staging: 87, dev: 84 }
  ];

  const databaseColors = {
    prodMain: '#2563EB',
    prodAnalytics: '#059669',
    staging: '#D97706',
    dev: '#DC2626'
  };

  const databaseLabels = {
    prodMain: 'Production Main',
    prodAnalytics: 'Production Analytics',
    staging: 'Staging Environment',
    dev: 'Development'
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{databaseLabels?.[entry?.dataKey]}:</span>
              <span className="font-medium text-foreground">{entry?.value}%</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Performance Trends</h3>
          <p className="text-sm text-muted-foreground">Database response time over {timeRange}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs text-muted-foreground">Live Data</span>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              domain={[0, 100]}
              label={{ value: 'Response Time (%)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {Object.entries(databaseColors)?.map(([key, color]) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={color}
                strokeWidth={2}
                dot={{ fill: color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
                name={databaseLabels?.[key]}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;