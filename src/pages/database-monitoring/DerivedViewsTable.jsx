import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const DerivedViewsTable = ({ views = [], selectedDatabase }) => {
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleRowExpansion = (viewId) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded?.has(viewId)) {
      newExpanded?.delete(viewId);
    } else {
      newExpanded?.add(viewId);
    }
    setExpandedRows(newExpanded);
  };

  const formatLastUpdated = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} hours ago`;
    } else {
      return date?.toLocaleDateString();
    }
  };

  const getRowCountBadge = (count) => {
    if (count > 100000) {
      return 'bg-error/10 text-error border-error/20';
    } else if (count > 10000) {
      return 'bg-warning/10 text-warning border-warning/20';
    } else {
      return 'bg-success/10 text-success border-success/20';
    }
  };

  const filteredViews = views?.filter(view => {
    if (selectedDatabase === 'all') return true;
    return view?.database === selectedDatabase;
  });

  const handleViewLink = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleCopyPath = (path) => {
    navigator.clipboard?.writeText(path);
    alert('Path copied to clipboard!');
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Database Derived Views</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Showing {filteredViews?.length} derived views for {selectedDatabase === 'all' ? 'all databases' : selectedDatabase}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
              onClick={() => window.location?.reload()}
            >
              Refresh Views
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Plus"
              iconPosition="left"
              onClick={() => alert('Create new view functionality would be implemented here')}
            >
              Create View
            </Button>
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">View Name</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Database</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Row Count</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Last Updated</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Dependencies</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredViews?.map((view, index) => (
              <React.Fragment key={view?.id}>
                <tr className="border-b border-border hover:bg-muted/20 transition-smooth">
                  <td className="py-3 px-4">
                    <div className="flex items-start space-x-3">
                      <button
                        onClick={() => toggleRowExpansion(view?.id)}
                        className="mt-1 p-1 hover:bg-muted rounded transition-smooth"
                      >
                        <Icon 
                          name={expandedRows?.has(view?.id) ? "ChevronDown" : "ChevronRight"} 
                          size={14} 
                          className="text-muted-foreground" 
                        />
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          <Icon name="Eye" size={16} className="text-primary" />
                          <h4 className="font-medium text-foreground text-sm">{view?.viewName}</h4>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 max-w-md">
                          {view?.description?.substring(0, 60)}...
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-foreground font-medium">{view?.database}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getRowCountBadge(view?.rowCount)}`}>
                      {view?.rowCount?.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-muted-foreground">
                      {formatLastUpdated(view?.lastUpdated)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {view?.dependencies?.slice(0, 2)?.map((dep, idx) => (
                        <span key={idx} className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full">
                          {dep}
                        </span>
                      ))}
                      {view?.dependencies?.length > 2 && (
                        <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                          +{view?.dependencies?.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="ExternalLink"
                        title="Open View"
                        onClick={() => handleViewLink(view?.link)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Copy"
                        title="Copy Path"
                        onClick={() => handleCopyPath(view?.path)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Settings"
                        title="View Settings"
                        onClick={() => alert(`Settings for ${view?.viewName}`)}
                      />
                    </div>
                  </td>
                </tr>

                {/* Expanded Row */}
                {expandedRows?.has(view?.id) && (
                  <tr className="border-b border-border bg-muted/10">
                    <td colSpan="6" className="p-4">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* View Details */}
                        <div>
                          <h5 className="text-sm font-medium text-foreground mb-3">View Details</h5>
                          <div className="space-y-3">
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground mb-1">Description</div>
                              <div className="text-sm text-foreground">
                                {view?.description}
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-card border border-border rounded-lg p-3">
                                <div className="text-xs text-muted-foreground mb-1">API Path</div>
                                <div className="text-sm font-mono text-foreground break-all">
                                  {view?.path}
                                </div>
                              </div>
                              <div className="bg-card border border-border rounded-lg p-3">
                                <div className="text-xs text-muted-foreground mb-1">Dashboard Link</div>
                                <button 
                                  onClick={() => handleViewLink(view?.link)}
                                  className="text-sm text-primary hover:text-primary/80 underline break-all text-left"
                                >
                                  Open in Dashboard
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Dependencies & Metadata */}
                        <div>
                          <h5 className="text-sm font-medium text-foreground mb-3">Dependencies & Metadata</h5>
                          
                          <div className="bg-card border border-border rounded-lg p-3 mb-3">
                            <div className="text-xs text-muted-foreground mb-2">Table Dependencies</div>
                            <div className="flex flex-wrap gap-2">
                              {view?.dependencies?.map((dep, idx) => (
                                <span key={idx} className="px-2 py-1 text-xs bg-accent/10 text-accent border border-accent/20 rounded-md font-mono">
                                  {dep}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground mb-1">Row Count</div>
                              <div className="text-lg font-semibold text-foreground">
                                {view?.rowCount?.toLocaleString()}
                              </div>
                            </div>
                            <div className="bg-card border border-border rounded-lg p-3">
                              <div className="text-xs text-muted-foreground mb-1">Last Updated</div>
                              <div className="text-sm text-foreground">
                                {new Date(view?.lastUpdated)?.toLocaleString()}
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
                            iconName="ExternalLink"
                            iconPosition="left"
                            onClick={() => handleViewLink(view?.link)}
                          >
                            Open View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="RefreshCw"
                            iconPosition="left"
                            onClick={() => alert(`Refresh view ${view?.viewName}`)}
                          >
                            Refresh Data
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Download"
                            iconPosition="left"
                            onClick={() => alert(`Export view ${view?.viewName}`)}
                          >
                            Export Data
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="BarChart3"
                            iconPosition="left"
                            onClick={() => alert(`View analytics for ${view?.viewName}`)}
                          >
                            View Analytics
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
        {filteredViews?.length === 0 && (
          <div className="p-12 text-center">
            <Icon name="Eye" size={48} className="text-muted-foreground/50 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-foreground mb-2">No derived views found</h4>
            <p className="text-muted-foreground mb-4">
              No derived views found for the selected database.
            </p>
            <Button
              variant="primary"
              iconName="Plus"
              iconPosition="left"
              onClick={() => alert('Create new view functionality would be implemented here')}
            >
              Create Your First View
            </Button>
          </div>
        )}
      </div>
      {/* Footer */}
      {filteredViews?.length > 0 && (
        <div className="p-4 border-t border-border bg-muted/20">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{filteredViews?.length} derived views total</span>
            <div className="flex items-center space-x-4">
              <span>Total rows: {filteredViews?.reduce((sum, v) => sum + v?.rowCount, 0)?.toLocaleString()}</span>
              <span>Unique dependencies: {new Set(filteredViews?.flatMap(v => v?.dependencies))?.size}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DerivedViewsTable;