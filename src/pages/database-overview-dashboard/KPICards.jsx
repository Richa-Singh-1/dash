import React from 'react';
import Icon from '../../components/AppIcon';

const KPICard = ({ title, value, unit, change, changeType, icon, status, description }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'healthy':
        return 'text-success border-success/20 bg-success/5';
      case 'warning':
        return 'text-warning border-warning/20 bg-warning/5';
      case 'critical':
        return 'text-error border-error/20 bg-error/5';
      default:
        return 'text-muted-foreground border-border bg-card';
    }
  };

  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-error';
    return 'text-muted-foreground';
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className={`bg-card border rounded-lg p-6 transition-smooth hover:shadow-elevation-2 ${getStatusColor()}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${status === 'healthy' ? 'bg-success/10' : status === 'warning' ? 'bg-warning/10' : status === 'critical' ? 'bg-error/10' : 'bg-muted'}`}>
            <Icon name={icon} size={20} className={status === 'healthy' ? 'text-success' : status === 'warning' ? 'text-warning' : status === 'critical' ? 'text-error' : 'text-muted-foreground'} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground/80 mt-1">{description}</p>
          </div>
        </div>
        {change && (
          <div className={`flex items-center space-x-1 ${getChangeColor()}`}>
            <Icon name={getChangeIcon()} size={14} />
            <span className="text-xs font-medium">{change}</span>
          </div>
        )}
      </div>
      
      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-semibold text-foreground">{value}</span>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
    </div>
  );
};

export default KPICard;