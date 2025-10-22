import React from 'react';
import Icon from '../../components/AppIcon';

const MetricsStrip = ({ metrics }) => {
  const formatDuration = (ms) => {
    if (ms >= 1000) {
      return `${(ms / 1000)?.toFixed(2)}s`;
    }
    return `${ms}ms`;
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000)?.toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000)?.toFixed(1)}K`;
    }
    return num?.toString();
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-error';
    if (change < 0) return 'text-success';
    return 'text-muted-foreground';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics?.map((metric, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${metric?.bgColor}`}>
              <Icon name={metric?.icon} size={24} color={metric?.iconColor} />
            </div>
            <div className={`flex items-center space-x-1 ${getChangeColor(metric?.change)}`}>
              <Icon name={getChangeIcon(metric?.change)} size={16} />
              <span className="text-sm font-medium">
                {Math.abs(metric?.change)}%
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">{metric?.title}</h3>
            <p className="text-2xl font-semibold text-foreground">
              {metric?.formatter ? metric?.formatter(metric?.value) : metric?.value}
            </p>
            <p className="text-xs text-muted-foreground">{metric?.subtitle}</p>
          </div>

          {/* Sparkline placeholder */}
          <div className="mt-4 h-8 bg-muted rounded opacity-50"></div>
        </div>
      ))}
    </div>
  );
};

export default MetricsStrip;