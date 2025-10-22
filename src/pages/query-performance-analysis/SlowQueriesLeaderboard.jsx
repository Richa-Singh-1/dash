import React from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const SlowQueriesLeaderboard = ({ queries, onViewDetails }) => {
  const formatDuration = (ms) => {
    if (ms >= 1000) {
      return `${(ms / 1000)?.toFixed(2)}s`;
    }
    return `${ms}ms`;
  };

  const getPerformanceColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getPerformanceBg = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Top Slow Queries</h3>
          <p className="text-sm text-muted-foreground">Queries requiring immediate attention</p>
        </div>
        <Button variant="outline" size="sm" iconName="RefreshCw">
          Refresh
        </Button>
      </div>
      <div className="space-y-4">
        {queries?.map((query, index) => (
          <div key={query?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-smooth">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  index === 0 ? 'bg-error text-error-foreground' :
                  index === 1 ? 'bg-warning text-warning-foreground' :
                  index === 2 ? 'bg-accent text-accent-foreground': 'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground truncate max-w-48">
                    {query?.statement}
                  </p>
                  <p className="text-xs text-muted-foreground">{query?.database}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">
                  {formatDuration(query?.avgDuration)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {query?.executions} executions
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`px-2 py-1 rounded text-xs font-medium ${getPerformanceBg(query?.optimizationScore)} ${getPerformanceColor(query?.optimizationScore)}`}>
                  Score: {query?.optimizationScore}%
                </div>
                <span className="text-xs text-muted-foreground">
                  CPU: {query?.cpuUsage}%
                </span>
                <span className="text-xs text-muted-foreground">
                  Memory: {query?.memoryUsage}MB
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  iconName="Eye"
                  onClick={() => onViewDetails(query)}
                >
                  View
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  iconName="Bookmark"
                >
                  Save
                </Button>
              </div>
            </div>

            {query?.recommendation && (
              <div className="mt-3 p-3 bg-accent/10 rounded border-l-4 border-accent">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
                  <p className="text-xs text-foreground">{query?.recommendation}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
          View All Slow Queries
        </Button>
      </div>
    </div>
  );
};

export default SlowQueriesLeaderboard;