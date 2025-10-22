import React from 'react';
import Icon from '../../components/AppIcon';

const StatusCard = ({ title, value, unit, status, icon, trend, threshold }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'text-error bg-red-50 border-red-200';
      case 'warning':
        return 'text-warning bg-amber-50 border-amber-200';
      case 'healthy':
        return 'text-success bg-green-50 border-green-200';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      case 'healthy':
        return 'CheckCircle';
      default:
        return 'Circle';
    }
  };

  const getTrendIcon = () => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (trend > 0) return status === 'critical' ? 'text-error' : 'text-success';
    if (trend < 0) return status === 'healthy' ? 'text-warning' : 'text-success';
    return 'text-muted-foreground';
  };

  return (
    <div className={`bg-card border rounded-lg p-4 transition-smooth hover:shadow-elevation-2 ${getStatusColor()}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name={icon} size={20} className="text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">{title}</h3>
        </div>
        <Icon name={getStatusIcon()} size={16} className={getStatusColor()?.split(' ')?.[0]} />
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-semibold text-foreground">{value}</span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
          {threshold && (
            <div className="text-xs text-muted-foreground mt-1">
              Threshold: {threshold}
            </div>
          )}
        </div>
        
        {trend !== undefined && (
          <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
            <Icon name={getTrendIcon()} size={14} />
            <span className="text-xs font-medium">
              {Math.abs(trend)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusCard;