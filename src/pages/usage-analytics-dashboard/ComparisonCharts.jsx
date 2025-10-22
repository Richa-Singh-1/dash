import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

import Button from '../../components/ui/Button';

const ComparisonCharts = () => {
  const [activeChart, setActiveChart] = useState('weekday');

  const weekdayWeekendData = [
    {
      time: '00:00',
      weekday: 245,
      weekend: 189
    },
    {
      time: '06:00',
      weekday: 1847,
      weekend: 892
    },
    {
      time: '12:00',
      weekday: 2341,
      weekend: 1456
    },
    {
      time: '18:00',
      weekday: 2847,
      weekend: 2103
    }
  ];

  const monthlyTrendData = [
    {
      month: 'Jan',
      currentYear: 45200,
      previousYear: 38900,
      growth: 16.2
    },
    {
      month: 'Feb',
      currentYear: 48700,
      previousYear: 41200,
      growth: 18.2
    },
    {
      month: 'Mar',
      currentYear: 52100,
      previousYear: 43800,
      growth: 18.9
    },
    {
      month: 'Apr',
      currentYear: 49800,
      previousYear: 42100,
      growth: 18.3
    },
    {
      month: 'May',
      currentYear: 54300,
      previousYear: 46700,
      growth: 16.3
    },
    {
      month: 'Jun',
      currentYear: 58900,
      previousYear: 49200,
      growth: 19.7
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-elevation-2">
          <p className="font-medium text-foreground mb-2">{label}</p>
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
                {entry?.value?.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Weekday vs Weekend Patterns */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Usage Patterns</h3>
            <p className="text-sm text-muted-foreground">Weekday vs Weekend comparison</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={activeChart === 'weekday' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveChart('weekday')}
            >
              Pattern View
            </Button>
            <Button variant="outline" size="sm" iconName="Download" />
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weekdayWeekendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
              <Legend />
              <Line 
                type="monotone" 
                dataKey="weekday" 
                stroke="#2563EB" 
                strokeWidth={3}
                name="Weekday Usage"
                dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="weekend" 
                stroke="#059669" 
                strokeWidth={3}
                name="Weekend Usage"
                dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">Peak Weekday</p>
            <p className="text-lg font-bold text-foreground">2,847</p>
            <p className="text-xs text-success">+12.3% vs last week</p>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">Peak Weekend</p>
            <p className="text-lg font-bold text-foreground">2,103</p>
            <p className="text-xs text-primary">+8.7% vs last week</p>
          </div>
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Monthly Trends</h3>
            <p className="text-sm text-muted-foreground">Year-over-year comparison</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Calendar">
              2024
            </Button>
            <Button variant="outline" size="sm" iconName="Download" />
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="previousYear" 
                fill="#94A3B8" 
                name="2023"
                radius={[2, 2, 0, 0]}
              />
              <Bar 
                dataKey="currentYear" 
                fill="#2563EB" 
                name="2024"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">Avg Growth</p>
            <p className="text-lg font-bold text-success">+17.9%</p>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">Best Month</p>
            <p className="text-lg font-bold text-foreground">June</p>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">YTD Total</p>
            <p className="text-lg font-bold text-foreground">309K</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonCharts;