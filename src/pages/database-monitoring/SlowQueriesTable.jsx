import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const SlowQueriesTable = ({ queries = [], selectedDatabase, timeRange }) => {
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleRowExpansion = (queryId) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded?.has(queryId)) {
      newExpanded?.delete(queryId);
    } else {
      newExpanded?.add(queryId);
    }
    setExpandedRows(newExpanded);
  };

  const formatDuration = (ms) => {
    if (ms > 1000) {
      return `${(ms / 1000)?.toFixed(2)}s`;
    }
    return `${ms}ms`;
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getImpactBadge = (impact) => {
    const colors = {
      high: 'bg-error/10 text-error border-error/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      low: 'bg-success/10 text-success border-success/20'
    };
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${colors?.[impact]}`}>
        {impact?.toUpperCase()}
      </span>
    );
  };

  const filteredQueries = queries?.filter(query => {
    if (selectedDatabase === 'all') return true;
    return query?.database === selectedDatabase;
  })?.slice(0, 20); // Top 20 queries

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Top 20 Slow Queries</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Showing {filteredQueries?.length} queries for {selectedDatabase === 'all' ? 'all databases' : selectedDatabase} ({timeRange})
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Filter"
              iconPosition="left"
              onClick={() => alert('Filter options would be implemented here')}
            >
              Filter
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="ArrowUpDown"
              iconPosition="left"
              onClick={() => alert('Sort options would be implemented here')}
            >
              Sort
            </Button>
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Query</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Database</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Avg Duration</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Max Duration</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Executions</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Impact</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredQueries?.map((query, index) => (
              <React.Fragment key={query?.id}>
                <tr className="border-b border-border hover:bg-muted/20 transition-smooth">
                  <td className="py-3 px-4">
                    <div className="flex items-start space-x-3">
                      <button
                        onClick={() => toggleRowExpansion(query?.id)}
                        className="mt-1 p-1 hover:bg-muted rounded transition-smooth"
                      >
                        <Icon 
                          name={expandedRows?.has(query?.id) ? "ChevronDown" : "ChevronRight"} 
                          size={14} 
                          className="text-muted-foreground" 
                        />
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded font-mono">
                            #{index + 1}
                          </span>
                          <h4 className="font-medium text-foreground text-sm">{query?.queryName}</h4>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 font-mono truncate max-w-md">
                          {query?.queryCode?.substring(0, 80)}...
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-foreground font-medium">{query?.database}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-sm font-medium ${getImpactColor(query?.impact)}`}>
                      {formatDuration(query?.avgDuration)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-muted-foreground">
                      {formatDuration(query?.maxDuration)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-foreground">
                      {query?.executions?.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {getImpactBadge(query?.impact)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        title="View Details"
                        onClick={() => alert(`View details for ${query?.queryName}`)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Zap"
                        title="Optimize Query"
                        onClick={() => alert(`Optimize ${query?.queryName}`)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Copy"
                        title="Copy Query"
                        onClick={() => navigator.clipboard?.writeText(query?.queryCode)}
                      />
                    </div>
                  </td>
                </tr>

                {/* Expanded Row */}
                {expandedRows?.has(query?.id) && (
                  <tr className="border-b border-border bg-muted/10">
                    <td colSpan="7" className="p-4">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Query Code */}
                        <div>
                          <h5 className="text-sm font-medium text-foreground mb-2">Query Code</h5>
                          <div className="bg-card border border-border rounded-lg p-3">
                            <pre className="text-xs font-mono text-foreground whitespace-pre-wrap break-words">
                              {query?.queryCode}
                            </pre>
                          </div>
                        </div>

                        {/* Query Metrics */}
                        <div>
                          <h5 className="text-sm font-medium text-foreground mb-2">Performance Metrics</h5>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground">Last Execution</div>
                              <div className="text-sm font-medium text-foreground">
                                {new Date(query?.lastExecution)?.toLocaleString()}
                              </div>
                            </div>
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground">Total Executions</div>
                              <div className="text-sm font-medium text-foreground">
                                {query?.executions?.toLocaleString()}
                              </div>
                            </div>
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground">Avg Duration</div>
                              <div className="text-sm font-medium text-foreground">
                                {formatDuration(query?.avgDuration)}
                              </div>
                            </div>
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground">Max Duration</div>
                              <div className="text-sm font-medium text-foreground">
                                {formatDuration(query?.maxDuration)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-4 pt-4 border-t border-border">
                        <div className="flex items-center space-x-3">
                          <Button
                            variant="primary"
                            size="sm"
                            iconName="TrendingUp"
                            iconPosition="left"
                            onClick={() => alert(`Analyze performance for ${query?.queryName}`)}
                          >
                            Analyze Performance
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="FileText"
                            iconPosition="left"
                            onClick={() => alert(`Generate execution plan for ${query?.queryName}`)}
                          >
                            Execution Plan
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="AlertTriangle"
                            iconPosition="left"
                            onClick={() => alert(`Create alert for ${query?.queryName}`)}
                          >
                            Create Alert
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredQueries?.length === 0 && (
          <div className="p-12 text-center">
            <Icon name="Search" size={48} className="text-muted-foreground/50 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-foreground mb-2">No slow queries found</h4>
            <p className="text-muted-foreground">
              No queries matching your criteria were found for the selected time range.
            </p>
          </div>
        )}
      </div>
      {/* Footer */}
      {filteredQueries?.length > 0 && (
        <div className="p-4 border-t border-border bg-muted/20">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing top {Math.min(filteredQueries?.length, 20)} slowest queries</span>
            <div className="flex items-center space-x-4">
              <span>Total duration: {formatDuration(filteredQueries?.reduce((sum, q) => sum + q?.avgDuration, 0))}</span>
              <span>Total executions: {filteredQueries?.reduce((sum, q) => sum + q?.executions, 0)?.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SlowQueriesTable;