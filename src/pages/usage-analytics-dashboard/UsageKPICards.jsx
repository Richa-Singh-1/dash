import React from 'react';
import Icon from '../../components/AppIcon';

const UsageKPICards = () => {
  const kpiData = [
    {
      id: 1,
      title: "Peak Concurrent Users",
      value: "2,847",
      change: "+12.5%",
      changeType: "increase",
      icon: "Users",
      description: "Highest simultaneous connections today",
      previousValue: "2,531",
      timeframe: "vs yesterday"
    },
    {
      id: 2,
      title: "Total Data Volume",
      value: "847.2 GB",
      change: "+8.3%",
      changeType: "increase",
      icon: "Database",
      description: "Data processed in last 24 hours",
      previousValue: "782.1 GB",
      timeframe: "vs yesterday"
    },
    {
      id: 3,
      title: "Storage Utilization",
      value: "73.4%",
      change: "-2.1%",
      changeType: "decrease",
      icon: "HardDrive",
      description: "Current storage capacity used",
      previousValue: "75.5%",
      timeframe: "vs last week"
    },
    {
      id: 4,
      title: "Connection Pool Efficiency",
      value: "94.7%",
      change: "+1.8%",
      changeType: "increase",
      icon: "Activity",
      description: "Pool utilization efficiency rate",
      previousValue: "92.9%",
      timeframe: "vs last week"
    }
  ];

  const getChangeColor = (changeType) => {
    return changeType === 'increase' ? 'text-success' : 'text-error';
  };

  const getChangeIcon = (changeType) => {
    return changeType === 'increase' ? 'TrendingUp' : 'TrendingDown';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {kpiData?.map((kpi) => (
        <div key={kpi?.id} className="bg-card rounded-lg border border-border p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-smooth">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name={kpi?.icon} size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">{kpi?.title}</h3>
                <p className="text-2xl font-bold text-foreground mt-1">{kpi?.value}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon 
                name={getChangeIcon(kpi?.changeType)} 
                size={16} 
                className={getChangeColor(kpi?.changeType)} 
              />
              <span className={`text-sm font-medium ${getChangeColor(kpi?.changeType)}`}>
                {kpi?.change}
              </span>
              <span className="text-sm text-muted-foreground">{kpi?.timeframe}</span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mt-3">{kpi?.description}</p>
          
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Previous:</span>
              <span className="font-medium text-foreground">{kpi?.previousValue}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UsageKPICards;